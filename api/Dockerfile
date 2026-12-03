# Utpost API. Byggs från repots ROT (context: . i compose.yaml, eller `docker build -f api/Dockerfile .`)
# eftersom api/ beror på workspace-paketet shared/ och lockfilen ligger i roten.
FROM node:22-alpine

# Installera tillgängliga säkerhetsuppdateringar för Alpine-paketen.
RUN apk upgrade --no-cache

WORKDIR /app

# Först bara paketfilerna. Det här lagret ändras sällan, så npm ci cachas mellan byggen
# och körs bara om när beroendena ändrats – inte varje gång en rad kod ändras.
COPY package.json package-lock.json ./
COPY shared/package.json shared/
COPY api/package.json api/
RUN npm ci --workspace=api --omit=dev
# npm behövs vid installationen, men API:et startas med node.
# Ta bort npm och dess beroenden ur den färdiga imagen.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

# Sedan koden. Ändras ofta, ligger därför sist.
COPY shared/ shared/
COPY api/ api/

WORKDIR /app/api
ARG GIT_SHA=dev
ENV GIT_SHA=${GIT_SHA}
EXPOSE 4000
# Node 22.18+ kör routes/guides.ts direkt – inget byggsteg behövs.
# API-processen kör som den befintliga användaren node.
USER node
CMD ["node", "src/boot.js"]