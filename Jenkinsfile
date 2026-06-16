pipeline {
    agent any

    environment {
        VITE_API_BASE_URL = 'http://localhost:8080'
        IMAGE_NAME = 'bankaccounts-frontend'
        IMAGE_TAG = "${env.BUILD_NUMBER ?: 'local'}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install') {
            steps {
                sh 'corepack enable && corepack prepare pnpm@10.13.1 --activate'
                sh 'pnpm install --frozen-lockfile'
            }
        }

        stage('Lint') {
            steps {
                sh 'pnpm lint'
            }
        }

        stage('Build') {
            steps {
                sh 'pnpm build'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build --build-arg VITE_API_BASE_URL=$VITE_API_BASE_URL -t $IMAGE_NAME:$IMAGE_TAG .'
            }
        }

        stage('Delivery Placeholder') {
            steps {
                echo 'Push, deploy, security scan, and Kubernetes rollout require approved environment credentials and infrastructure details.'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'dist/**', allowEmptyArchive: true
        }
    }
}
