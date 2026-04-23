# Stage 1: Build the application
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Run the application
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/esellingtea-0.0.1-SNAPSHOT.jar app.jar
# Koyeb natively binds to port 8000 by default unless mapped, but we will expose 8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
