function chunkedStringify(data) {
  let stringify = "";

  if (Array.isArray(data)) {
    stringify += "[";
    data.forEach((value, index, array) => {
      const endLoop = array.length - 1 === index;
      const stringifyValue = chunkedStringify(value);

      stringify += endLoop ? stringifyValue : `${stringifyValue},`;
    }, []);

    return `${stringify}]`;
  }

  if (typeof data === "object" && ![null, undefined, NaN].includes(data)) {
    stringify += "{";

    const entries = Object.entries(data);

    entries.forEach(([key, value], index, array) => {
      const endLoop = array.length - 1 === index;
      const stringifyValue = chunkedStringify(value);

      stringify += endLoop ? `"${key}":${stringifyValue}` : `"${key}":${stringifyValue},`;
    });

    return `${stringify}}`;
  }

  return data === undefined ? null : JSON.stringify(data);
}

function chunkedParse(json) {}

export { chunkedStringify, chunkedParse };
