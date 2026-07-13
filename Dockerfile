FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src
COPY ["surprise/surprise/surprise.csproj", "surprise/"]
RUN dotnet restore "surprise/surprise.csproj"
COPY surprise/ .

FROM build AS publish
WORKDIR "/src/surprise"
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "surprise.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM base AS final
USER $APP_UID
WORKDIR /app
COPY --from=publish --exclude=*.pdb /app/publish .

HEALTHCHECK --interval=10m --timeout=10s --start-period=10s --start-interval=10s \
    CMD curl -f http://localhost:8080 || exit 1

ENTRYPOINT ["dotnet", "surprise.dll"]
