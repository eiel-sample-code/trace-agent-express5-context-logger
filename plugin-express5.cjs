const { patch, unpatch, versions } = require('@google-cloud/trace-agent/build/src/plugins/plugin-express')[0]

module.exports = [{ versions: '5.x', patch , unpatch }]
