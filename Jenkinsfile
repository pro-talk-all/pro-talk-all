pipeline {
    agent any

    environment {
        // === 1. 배포 및 인프라 설정 (Mysql, Redis 등)
        COMPOSE_PROJECT_NAME   = 'protalk'
        MYSQL_ROOT_PASSWORD    = credentials('mysql-root-password')
        MYSQL_DATABASE         = credentials('mysql-database-name')
        MYSQL_USER             = credentials('mysql-user-id')
        MYSQL_PASSWORD         = credentials('mysql-user-password')

        DB_USERNAME            = credentials('db-username')
        DB_PASSWORD            = credentials('db-password')

        // # JWT 설정
        JWT_SECRET             = credentials('jwt-secret')

        JWT_ACCESS_EXPIRATION  = 3600000
        JWT_REFRESH_EXPIRATION = 60480000

        // # spring mail 설정
        MAIL_USERNAME          = credentials('mail-username')
        MAIL_PASSWORD          = credentials('mail-password')

    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Create Env File') {
            steps {
                sh '''
                    echo "MYSQL_ROOT_PASSWORD=${MYSQL_ROOT_PASSWORD}" > .env
                    echo "MYSQL_DATABASE=${MYSQL_DATABASE}" >> .env
                    echo "MYSQL_USER=${MYSQL_USER}" >> .env
                    echo "MYSQL_PASSWORD=${MYSQL_PASSWORD}" >> .env
                    echo "DB_USERNAME=${DB_USERNAME}" >> .env
                    echo "DB_PASSWORD=${DB_PASSWORD}" >> .env
                    
                    # JWT
                    echo "JWT_ACCESS_EXPIRATION=${JWT_ACCESS_EXPIRATION}" >> .env
                    echo "JWT_REFRESH_EXPIRATION=${JWT_REFRESH_EXPIRATION}" >> .env

                    # Mail
                    echo "MAIL_USERNAME=${MAIL_USERNAME}" >> .env
                    echo "MAIL_PASSWORD=${MAIL_PASSWORD}" >> .env

                    # JWT Secret Key
                    mkdir -p ./backend/src/main/resources
                    cp $JWT_SECRET ./backend/src/main/resources/jwt_secret.pem
                '''
            }
        }

        stage('Build & Deploy') {
            when {
                branch 'master'
            }
            steps {
                echo "Master Branch Build & Deploy"
                sh '''
                    # 기존 컨테이너 제거
                    docker rm -f protalk_backend protalk_frontend || true

                    if docker compose version > /dev/null 2>&1; then
                        docker compose up -d --build --no-deps backend frontend
                    else
                        docker-compose up -d --build --no-deps backend frontend
                    fi
                '''
            }
        }

        stage('FrontEnd Build Check'){
            when{
                branch 'front/develop'
            }
            steps{
                echo "FrontEnd Build Check"
                script {
                    def imageTag = "test-front-${env.BUILD_ID}"
                    try{
                        sh "docker build -t ${imageTag} ./frontend"
                    }finally{
                        sh "docker rmi ${imageTag} || true"
                    }
                }
            }
        }

        stage('BackEnd Build Check'){
            when{
                branch 'back/develop'
            }
            steps{
                echo "BackEnd Build Check"
                script {
                    def imageTag = "test-back-${env.BUILD_ID}"
                    try{
                        sh "docker build -t ${imageTag} ./backend"
                    }finally{
                        sh "docker rmi ${imageTag} || true"
                    }
                }
            }
        }

        stage('Cleanup') {
            steps {
                sh 'docker image prune -f'
            }
        }
    }

    post {
        success {
            echo "Pipeline Succeeded"
        }
        failure {
            echo "Pipeline Failed"
        }
    }
}
