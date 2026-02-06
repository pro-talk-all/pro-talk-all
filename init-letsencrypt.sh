#!/bin/bash

# 1. Docker Compose 명령어 자동 감지
if command -v docker-compose >/dev/null 2>&1; then
  compose_cmd="docker-compose"
elif docker compose version >/dev/null 2>&1; then
  compose_cmd="docker compose"
else
  echo 'Error: docker-compose or docker compose is not installed.' >&2
  exit 1
fi

domains=(protalkall.site www.protalkall.site)
rsa_key_size=4096
data_path="./certbot"
email="jaonz0824@gmail.com" # 이메일 주소
staging=0 # 테스트용이면 1, 실제 발급이면 0

# 2. SSL 설정 파일 다운로드 (없으면)
if [ ! -e "$data_path/conf/options-ssl-nginx.conf" ] || [ ! -e "$data_path/conf/ssl-dhparams.pem" ]; then
  echo "### Downloading recommended TLS parameters ..."
  mkdir -p "$data_path/conf"
  curl -s https://raw.githubusercontent.com/certbot/certbot/master/certbot-nginx/certbot_nginx/_internal/tls_configs/options-ssl-nginx.conf > "$data_path/conf/options-ssl-nginx.conf"
  curl -s https://raw.githubusercontent.com/certbot/certbot/master/certbot/certbot/ssl-dhparams.pem > "$data_path/conf/ssl-dhparams.pem"
  echo
fi

# 3. 기존 더미/잘못된 인증서 정리 및 컨테이너 정리 (Jenkins 제외)
echo "### Cleaning up old certificates and containers (Preserving Jenkins) ..."
# Jenkins(jenkins-server)를 제외한 애플리케이션 컨테이너만 정리
docker rm -f protalk_frontend protalk_backend protalk_nginx protalk_certbot protalk_db protalk_redis || true

# 4. 더미 인증서 생성 (Nginx를 켜기 위함)
echo "### Creating dummy certificate for $domains ..."
path="/etc/letsencrypt/live/$domains"
mkdir -p "$data_path/conf/live/$domains"
$compose_cmd -p protalk run --rm --entrypoint "\
  openssl req -x509 -nodes -newkey rsa:4096 -days 1\
    -keyout '$path/privkey.pem' \
    -out '$path/fullchain.pem' \
    -subj '/CN=localhost'" certbot
echo

# 5. Nginx 시작 (더미 인증서로 실행)
echo "### Starting Nginx ..."
$compose_cmd -p protalk up --force-recreate -d nginx
echo

# 6. 더미 인증서 삭제
echo "### Deleting dummy certificate for $domains ..."
$compose_cmd -p protalk run --rm --entrypoint "\
  rm -Rf /etc/letsencrypt/live/$domains && \
  rm -Rf /etc/letsencrypt/archive/$domains && \
  rm -Rf /etc/letsencrypt/renewal/$domains.conf" certbot
echo

# 7. 진짜 인증서 발급 요청 (HTTP-01 Challenge, 자동)
echo "### Requesting Let's Encrypt certificate for $domains ..."

# 도메인 인자 구성
domain_args=""
for domain in "${domains[@]}"; do
  domain_args="$domain_args -d $domain"
done

# 이메일 인자 구성
case "$email" in
  "") email_arg="--register-unsafely-without-email" ;;
  *) email_arg="-m $email" ;;
esac

# 스테이징 모드 (테스트용)
if [ $staging != "0" ]; then staging_arg="--staging"; fi

# 명령어 실행 (웹루트 방식)
$compose_cmd -p protalk run --rm --entrypoint "\
  certbot certonly --webroot -w /var/www/certbot \
    $staging_arg \
    $email_arg \
    $domain_args \
    --rsa-key-size $rsa_key_size \
    --agree-tos \
    --force-renewal" certbot
echo

# 8. Nginx 설정 재로드 (진짜 인증서 적용)
echo "### Reloading Nginx ..."
$compose_cmd -p protalk exec nginx nginx -s reload
