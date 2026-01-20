FROM node:lts-alpine

LABEL author="Muhammad Fajrin Saputra,S.Kom"
LABEL desc="applikasi server sederhana"
LABEL materi="testing ENV"

ENV PORT=3088
EXPOSE  ${PORT}

RUN mkdir app
COPY index.mjs app
CMD node app/index.mjs
