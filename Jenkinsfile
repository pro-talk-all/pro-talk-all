pipeline {
    agent any

    environment {
        // === 1. 배포 및 인프라 설정 ===
        COMPOSE_PROJECT_NAME   = 'protalk'

        // Credentials binding (환경변수로 주입)
        MYSQL_ROOT_PASSWORD    = credentials('mysql-root-password')
        MYSQL_DATABASE         = credentials('mysql-database-name')
        MYSQL_USER             = credentials('mysql-user-id')
        MYSQL_PASSWORD         = credentials('mysql-user-password')

        DB_USERNAME            = credentials('db-username')
        DB_PASSWORD            = credentials('db-password')

        JWT_SECRET             = credentials('jwt-secret')
        JWT_ACCESS_EXPIRATION  = 3600000
        JWT_REFRESH_EXPIRATION = 60480000

        MAIL_USERNAME          = credentials('mail-username')
        MAIL_PASSWORD          = credentials('mail-password')

        GMS_API_KEY            = credentials('gms-api-key')
        GMS_API_URL            = credentials('gms-api-url')
        GMS_API_FEEDBACK       = credentials('gms-api-feedback')


        TURN_SECRET            = credentials('turn-secret')

        // SSL Certificate Path (Server Persistence)
        SSL_PATH               = '/home/ubuntu/ssl-certs'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                // 디버깅용: 현재 잡히는 브랜치 이름 출력
                sh 'echo "Current GIT_BRANCH: ${GIT_BRANCH}"'
            }
        }

        stage('Create Env File') {
            steps {
                sh '''
                    echo "MYSQL_ROOT_PASSWORD=$MYSQL_ROOT_PASSWORD" > .env
                    echo "MYSQL_DATABASE=$MYSQL_DATABASE" >> .env
                    echo "MYSQL_USER=$MYSQL_USER" >> .env
                    echo "MYSQL_PASSWORD=$MYSQL_PASSWORD" >> .env
                    echo "DB_USERNAME=$DB_USERNAME" >> .env
                    echo "DB_PASSWORD=$DB_PASSWORD" >> .env

                    # JWT
                    echo "JWT_ACCESS_EXPIRATION=$JWT_ACCESS_EXPIRATION" >> .env
                    echo "JWT_REFRESH_EXPIRATION=$JWT_REFRESH_EXPIRATION" >> .env

                    # Mail
                    echo "MAIL_USERNAME=$MAIL_USERNAME" >> .env
                    echo "MAIL_PASSWORD=$MAIL_PASSWORD" >> .env

                    # TURN
                    echo "TURN_SECRET=$TURN_SECRET" >> .env

                    # GMS
                    echo "GMS_API_KEY=$GMS_API_KEY" >> .env
                    echo "GMS_API_URL=$GMS_API_URL" >> .env
                    echo "GMS_API_URL_FEEDBACK=$GMS_API_FEEDBACK" >> .env

                    # SSL Certificate Path
                    echo "SSL_PATH=$SSL_PATH" >> .env

                    # JWT Secret Key
                    echo "Checking JWT_SECRET file at: $JWT_SECRET"
                    if [ -f "$JWT_SECRET" ]; then
                        echo "File exists. Copying..."
                        mkdir -p ./backend/src/main/resources
                        cp "$JWT_SECRET" ./backend/src/main/resources/jwt_secret.pem

                        echo "Reading content..."
                        # .env에 JWT_SECRET 환경변수 추가 (메타문자 문제 방지 위해 작은 따옴표 사용 시도)
                        SECRET_CONTENT=$(cat "$JWT_SECRET" | tr -d '\r' | tr -d '\n')

                        if [ -z "$SECRET_CONTENT" ]; then
                            echo "ERROR: Secret content is empty!"
                        else
                            echo "JWT_SECRET=${SECRET_CONTENT}" >> .env
                            echo "Added JWT_SECRET to .env (Length: ${#SECRET_CONTENT})"
                        fi
                    else
                        echo "ERROR: JWT_SECRET file not found at $JWT_SECRET"
                    fi
                '''
            }
        }

        // === Master 배포 ===
        stage('Build & Deploy') {
            when {
                expression {
                    return env.GIT_BRANCH == 'origin/master' || env.GIT_BRANCH == 'refs/remotes/origin/master'
                }
            }
            steps {
                echo "🚀 Master Branch Detected: Starting Deploy..."
                sh '''
                    # 1. 기존 컨테이너 및 네트워크 정리
                    echo "🧹 Cleaning up old containers..."

                    if docker compose version > /dev/null 2>&1; then
                        # docker compose down --remove-orphans || true # NEVER RUN DOWN (Kills Jenkins)
                        echo "Skipping docker compose down to protect Jenkins."
                    fi

                    # DB 데이터 초기화 로직 유지 (필요 시 주석 제거)
                    # echo "🧹 Removing DB data volume using Docker..."
                    # docker run --rm -v $(pwd):/app -w /app alpine rm -rf db-data

                    # 충돌 방지를 위해 앱 컨테이너만 명시적으로 삭제 (Jenkins 제외)
                    docker rm -f protalk_db protalk_redis protalk_backend protalk_frontend protalk_nginx protalk_certbot protalk_coturn || true


                    # 2. 새로 빌드하고 실행 (Jenkins 제외하고 실행)
                    echo "🔥 Starting new containers (excluding Jenkins)..."
                    SERVICES="db redis backend frontend nginx certbot coturn"

                    if docker compose version > /dev/null 2>&1; then
                        docker compose up -d --build $SERVICES
                    else
                        docker-compose up -d --build $SERVICES
                    fi
                '''
            }
        }

        // === FrontEnd CI ===
        stage('FrontEnd Build Check'){
            when{
                expression {
                    return env.GIT_BRANCH == 'origin/front/develop' || env.GIT_BRANCH == 'refs/remotes/origin/front/develop'
                }
            }
            steps{
                echo "🎨 FrontEnd Develop Branch Detected: Testing Build..."
                script {
                    // 이미지 태그에 쉘 변수가 아닌 Groovy 변수 바인딩 사용
                    def imageTag = "test-front-${env.BUILD_ID}"
                    try{
                        // Groovy 변수를 문자열 안에 넣을때는 쌍따옴표 필요
                        sh "docker build -t ${imageTag} ./frontend"
                    } finally {
                        sh "docker rmi ${imageTag} || true"
                    }
                }
            }
        }

        // === BackEnd CI ===
        stage('BackEnd Build Check'){
            when{
                expression {
                    return env.GIT_BRANCH == 'origin/back/develop' || env.GIT_BRANCH == 'refs/remotes/origin/back/develop'
                }
            }
            steps{
                echo "🛠️ BackEnd Develop Branch Detected: Testing Build..."
                script {
                    def imageTag = "test-back-${env.BUILD_ID}"
                    try{
                        sh "docker build -t ${imageTag} ./backend"
                    } finally {
                        sh "docker rmi ${imageTag} || true"
                    }
                }
            }
        }

        stage('Cleanup') {
            steps {
                script {
                    sh '''
                        echo "🧹 Smart Cleanup Started..."
                        docker image prune -f || true
                        echo "✨ Cleanup completed (Active containers are safe)."
                    '''
                }
            }
        }
    }

    post {
        success {
            echo "✅ Pipeline Succeeded"
        }
        failure {
            echo "❌ Pipeline Failed"
        }
    }
}
