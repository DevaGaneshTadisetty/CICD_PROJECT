# ===== Build stage =====
FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /app

# Copy pom.xml and download dependencies (cache layer)
COPY pom.xml .
RUN mvn -B -f pom.xml dependency:go-offline

# Copy source and build the jar
COPY src ./src
RUN mvn -B -DskipTests package

# ===== Runtime stage =====
FROM eclipse-temurin:17-jdk AS runtime
WORKDIR /app

# Copy jar from build stage
COPY --from=build /app/target/*.jar app.jar

# Set JVM options (optional)
ENV JAVA_OPTS=""

# Run the app
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
