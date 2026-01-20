FROM node:lts-alpine

WORKDIR /app

# ini artinya mengcopy file index.mjs, ke wordir saat ini, bisa relatif path, bisa juga absolut path
# ini langsung menjuju /app
COPY index.mjs .

EXPOSE 8080


# ini otomatis berjalan di wordir saat ini , dalam hal ini /app
CMD node index.mjs
