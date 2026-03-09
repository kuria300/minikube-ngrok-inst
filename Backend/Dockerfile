# syntax=docker/dockerfile:1

# Comments are provided throughout this file to help you get started.
# If you need more help, visit the Dockerfile reference guide at
# https://docs.docker.com/go/dockerfile-reference/

# Want to help us make this template better? Share your feedback here: https://forms.gle/ybq9Krt8jtBL3iCk7

FROM node:20-bullseye

# Use production node environment by default.
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev
# Run the application as a non-root user.

COPY prisma ./prisma
RUN npx prisma generate

USER node

# Copy the rest of the source files into the image.
COPY . .

# Expose the port that the application listens on.
EXPOSE 5000

ENV NODE_ENV production

# Run the application.
CMD npm start
