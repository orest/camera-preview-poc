#!/bin/bash
APP_NAME="video-test"
echo "📦 Building Angular project..."
ionic build

npx cap copy android

echo "📋 Syncing Capacitor (plugins + config)..."
npx cap sync android

echo "🧹 Cleaning Android build..."
cd android
./gradlew clean
cd ..

echo "📱 Launching Android Studio for $APP_NAME..."
npx cap open android
