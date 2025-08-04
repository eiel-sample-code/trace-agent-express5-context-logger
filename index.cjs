const TraceAgent = require('@google-cloud/trace-agent')
const Config = require('@google-cloud/trace-agent/build/src/config')
const path = require('path')

const tracer = TraceAgent.start({
  logLevel: 4,
  plugins: {
    ...Config.defaultConfig.plugins,
    'express': path.join(__dirname, 'plugin-express5.cjs')
  }
})

const winston = require('winston')
const {LoggingWinston} = require('@google-cloud/logging-winston')

const express = require('express')

const app = express()
const port = 3000

const loggingWinston = new LoggingWinston();
const logger = winston.createLogger({
  level: 'info',
  transports: [
    new winston.transports.Console(),
    loggingWinston,
  ],
})

app.get('/', (req, res) => {
  const customSpan = tracer.createChildSpan({name: 'my-custom-span'});
  logger.info('hello')
  res.send('Hello World!')
  customSpan.endSpan()
  logger.info('bye')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
