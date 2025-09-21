# Stage 1: Build the Angular application
FROM node:14 as builder

ENV http_proxy=http://192.168.42.15:3128/
ENV https_proxy=http://192.168.42.15:3128/
ENV HTTP_PROXY=http://192.168.42.15:3128/
ENV HTTPS_PROXY=http://192.168.42.15:3128/
# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy the rest of the application files
COPY . .

# Build the Angular application
# Define the build environment argument
ARG BUILD_ENV
ENV BUILD_ENV=${BUILD_ENV}

# Debug: Print the value of BUILD_ENV to ensure it's passed correctly
RUN echo "BUILD_ENV is set to: $BUILD_ENV"

# Execute the build command based on the environment
RUN if [ "$BUILD_ENV" = "dev" ]; then npm run build_development; \
    elif [ "$BUILD_ENV" = "stg" ]; then npm run build_development; \
    elif [ "$BUILD_ENV" = "preprod" ]; then npm run build_preprod; \
    elif [ "$BUILD_ENV" = "main" ]; then npm run build_prod; \
    else echo "Unknown build environment: $BUILD_ENV" && exit 1; \
    fi



# Stage 2: Create the production image using Nginx
FROM nginx:stable

# Copy the built Angular application from the previous stage
COPY --from=builder /app/dist/webapp /usr/share/nginx/html

# Expose the port on which Nginx will listen
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]
