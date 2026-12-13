let queue = Promise.resolve();

async function withProductLock(operation) {
  const previous = queue;

  let release;

  queue = new Promise((resolve) => {
    release = resolve;
  });

  await previous;

  try {
    return await operation();
  } finally {
    release();
  }
}

module.exports = withProductLock;