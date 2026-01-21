pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = 'protalk'
        MYSQL_ROOT_PASSWORD = credentials('mysql-root-password')
        MYSQL_DATABASE      = credentials('mysql-database-name')
        MYSQL_USER          = credentials('mysql-user-id')
        MYSQL_PASSWORD      = credentials('mysql-user-password')
        DB_USERNAME         = credentials('db-username')
        DB_PASSWORD         = credentials('db-password')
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
                '''
            }
        }

        stage('Build & Deploy') {
            when {
                branch 'master'
            }
            steps {
                sh '''
                    docker rm -f protalk_backend protalk_frontend || true

                    if docker compose version > /dev/null 2>&1; then
                        docker compose up -d --build --no-deps backend frontend
                    else
                        docker-compose up -d --build --no-deps backend frontend
                    fi
                '''
            }
        }

        stage('Cleanup') {
            steps {
                sh 'docker image prune -f'
            }
        }
    }
}
