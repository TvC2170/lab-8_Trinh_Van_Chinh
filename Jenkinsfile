pipeline {
    agent any

    environment {
        DOCKER_USER    = 'YOUR_DOCKERHUB_USERNAME'
        DOCKER_IMAGE   = "${DOCKER_USER}/devops-lab8-app"
        DOCKER_TAG     = "${env.BUILD_NUMBER}"
        CONTAINER_NAME = 'lab8-cd-production'
        APP_PORT       = '3002'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'CD STEP 1/6: CHECKOUT'
                checkout scm
            }
        }
        stage('Docker Build') {
            steps {
                echo 'CD STEP 2/6: BUILD IMAGE'
                sh 'docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} -t ${DOCKER_IMAGE}:latest .'
            }
        }
        stage('Docker Scan') {
            steps {
                echo 'CD STEP 3/6: SCAN IMAGE'
                sh 'docker scout quickview ${DOCKER_IMAGE}:${DOCKER_TAG} || echo "Docker Scout unavailable; optional scan skipped"'
            }
        }
        stage('Push to Registry') {
            steps {
                echo 'CD STEP 4/6: PUSH TO DOCKER HUB'
                withCredentials([usernamePassword(credentialsId: 'docker-hub-credentials_1', usernameVariable: 'HUB_USER', passwordVariable: 'HUB_PASS')]) {
                    sh '''
                        test "$HUB_USER" = "$DOCKER_USER" || { echo "DOCKER_USER must match the Docker Hub credential"; exit 1; }
                        echo "$HUB_PASS" | docker login -u "$HUB_USER" --password-stdin
                        docker push "$DOCKER_IMAGE:$DOCKER_TAG"
                        docker push "$DOCKER_IMAGE:latest"
                    '''
                }
            }
        }
        stage('Deploy Container') {
            steps {
                echo 'CD STEP 5/6: DEPLOY CONTAINER'
                sh '''
                    docker stop "$CONTAINER_NAME" 2>/dev/null || true
                    docker rm "$CONTAINER_NAME" 2>/dev/null || true
                    docker run -d --name "$CONTAINER_NAME" -p "$APP_PORT:3000" --restart unless-stopped "$DOCKER_IMAGE:$DOCKER_TAG"
                '''
            }
        }
        stage('Verify Deploy') {
            steps {
                echo 'CD STEP 6/6: VERIFY'
                sh '''
                    for attempt in $(seq 1 20); do
                        if curl --fail --silent http://host.docker.internal:${APP_PORT}/health; then break; fi
                        sleep 2
                    done
                    curl --fail http://host.docker.internal:${APP_PORT}/health
                    curl --fail http://host.docker.internal:${APP_PORT}/
                '''
            }
        }
    }

    post {
        success { echo "CD PIPELINE SUCCESS — Deployed ${DOCKER_IMAGE}:${DOCKER_TAG}" }
        failure { echo 'CD PIPELINE FAILED — Check the stage logs.' }
        always { cleanWs() }
    }
}
