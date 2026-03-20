self.importScripts('/stockfish.js');

let engine;
let engineReady = false;
let messageQueue = [];

function send(command) {
  if (!engineReady || !engine) {
    messageQueue.push(command);
    return;
  }
  
  if (typeof engine.postMessage === 'function') {
    engine.postMessage(command);
  } else if (typeof engine === 'function') {
    engine(command);
  }
}

self.onmessage = function (e) {
  const data = e.data || {};
  const { type, payload } = data;

  if (type === 'init') {
    if (engine) return; // Already initing/inited

    const handleEngineMessage = function (msg) {
      const text = typeof msg === 'string' ? msg : (msg?.data || '');
      if (text) {
        self.postMessage({ type: 'output', payload: text });
      }
    };

    Stockfish({
      locateFile: (file) => {
        // Force the worker to load exactly stockfish.wasm, not stockfish-worker.wasm
        if (file.endsWith('.wasm')) return '/stockfish.wasm';
        return `/${file}`;
      },
    }).then((stockfish) => {
      engine = stockfish;
      engineReady = true;

      // Ensure we listen for engine output
      if (typeof engine.addMessageListener === 'function') {
        engine.addMessageListener(handleEngineMessage);
      } else {
        engine.onmessage = handleEngineMessage;
      }

      // Warm up
      send('uci');
      send('isready');

      // Flush queued messages sent before ready
      messageQueue.forEach(cmd => send(cmd));
      messageQueue = [];
      
    }).catch(err => {
      self.postMessage({ type: 'output', payload: `error checking stockfish: ${err.message}` });
    });

    return;
  }

  if (type === 'command') {
    send(payload);
    return;
  }

  if (type === 'quit') {
    send('quit');
    self.close();
  }
};