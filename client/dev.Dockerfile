FROM node:24

WORKDIR /usr/src/app

COPY . .

# Change npm ci to npm install since we are going to be in development mode
RUN npm install

# npm run dev is the command to star the application in development mode
CMD ["npm", "run", "dev", "--", "--host"]