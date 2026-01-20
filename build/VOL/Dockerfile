FROM node:lts-alpine

LABEL author="Muhammad Fajrin Saputra,S.Kom"
LABEL desc="applikasi server sederhana,"
LABEL materi="testing VOL"

ENV PORT=3088
ENV APP_DATA=/dataSaya
EXPOSE  ${PORT}

RUN mkdir dataSaya
RUN mkdir app


#VOLUME /dataSaya 
VOLUME ${APP_DATA} 

COPY index.mjs app
CMD node app/index.mjs
