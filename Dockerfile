FROM node:22.20.0-bookworm-slim AS build
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
ENV HUSKY=0
RUN npm install --global "$(node -p 'require("./package.json").packageManager')" \
    && pnpm install --frozen-lockfile

COPY . .
ARG SITE_BASE=/
ARG SITE_ORIGIN
RUN pnpm run build \
    && mkdir -p "/site${SITE_BASE}" \
    && cp -r dist/. "/site${SITE_BASE}" \
    && sed "s|__SITE_BASE__|${SITE_BASE}|g" nginx.conf > /default.conf

FROM nginx:alpine
COPY --from=build /site/ /srv/
COPY --from=build /default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
