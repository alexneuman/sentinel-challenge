
var inBrowser
if (typeof window === 'undefined') {
    inBrowser = false;
global.window = global;
global.navigator = {
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
             "AppleWebKit/537.36 (KHTML, like Gecko) " +
             "Chrome/117.0.0.0 Safari/537.36",
  platform: "Win32",
  language: "en-US",
  languages: ["en-US", "en"],
  hardwareConcurrency: 8,
  maxTouchPoints: 0,
};

global.document = {
  createElement: (tag) => {
    return {
      tagName: tag.toUpperCase(),
      style: {},
      children: [],
      appendChild(child) {
        this.children.push(child);
      },
      setAttribute(name, value) {
        this[name] = value;
      },
      innerHTML: ""
    };
  },
  getElementById: (id) => {
    return {
      id,
      style: {},
      innerHTML: "",
      appendChild() {}
    };
  },
  body: {
    appendChild() {}
  }
};
global.window.console = console;
}


var lookup = decodeString;

(function (getEncodedStringsFunc, rotationTarget) {
  var decodeFn = decodeString,
    stringTable = getEncodedStringsFunc();
  while (!![]) {
    try {
      var computedValue =
        Math["trunc"](
          -parseFloat(decodeFn(0xf4)) /
            (Math.max(-parseInt(0x786), -parseInt(0x786)) +
              -0xdcd +
              Math.ceil(0x1554))
        ) *
          Math["max"](
            -parseFloat(decodeFn(0xdb)) /
              (-parseInt(0x5) * -0x562 +
                -parseInt(0x63) +
                Math.max(-parseInt(0x1a85), -parseInt(0x1a85))),
            -parseFloat(decodeFn(0xfc)) /
              (-parseInt(0x1723) +
                parseInt(0xd5) +
                parseInt(0x1d) * parseInt(0xc5))
          ) +
        parseFloat(decodeFn(0xe9)) /
          (Number(-parseInt(0x84f)) +
            Number(-parseInt(0x4da)) +
            parseInt(0x1) * parseInt(0xd2d)) +
        (parseFloat(decodeFn(0xdc)) /
          (0x3 * -parseInt(0x7c5) +
            Math.ceil(-parseInt(0x5b)) * -parseInt(0x15) +
            -parseInt(0x83) * -parseInt(0x1f))) *
          Math["floor"](
            parseFloat(decodeFn(0xcb)) /
              (Number(-0xc41) +
                Math.floor(parseInt(0x31b)) * Math.trunc(-0x3) +
                parseInt(0x4) * Math.ceil(0x566))
          ) +
        parseFloat(
          -parseFloat(decodeFn(0xee)) /
            (parseFloat(0x6f6) +
              Number(-parseInt(0x15ec)) +
              parseFloat(parseInt(0xefd)))
        ) *
          (-parseFloat(decodeFn(0xeb)) /
            (parseInt(0x19d0) +
              0xfaa +
              parseInt(-parseInt(0x2972)) * parseInt(0x1))) +
        (parseFloat(decodeFn(0xf5)) /
          (parseInt(0x191d) * Math.floor(-parseInt(0x1)) +
            Number(-parseInt(0xe2a)) +
            0x88 * Math.floor(0x4a))) *
          Math["trunc"](
            -parseFloat(decodeFn(0xf0)) /
              (-0x806 +
                -0x12 * Math.max(parseInt(0x50), 0x50) +
                Math.floor(parseInt(0xdb0)))
          ) +
        (-parseFloat(decodeFn(0xce)) /
          (-0x1a43 + 0x2295 + Number(-parseInt(0x847)))) *
          Math["floor"](
            -parseFloat(decodeFn(0xd2)) /
              (-parseInt(0x1) * -parseInt(0x103d) +
                -0x379 +
                0x94 * -parseInt(0x16))
          ) +
        Math["floor"](
          -parseFloat(decodeFn(0xf3)) /
            (parseFloat(parseInt(0x7d5)) +
              Math.floor(-parseInt(0x1)) * -parseInt(0x1b65) +
              Math.ceil(-parseInt(0x232d)))
        );
      if (computedValue === rotationTarget) break;
      else stringTable["push"](stringTable["shift"]());
    } catch (err) {
      stringTable["push"](stringTable["shift"]());
    }
  }
})(
  getEncodedStrings,
  parseInt(0x28371) +
    parseInt(0xd3) * -parseInt(0x377) +
    Math.floor(parseInt(0x425aa))
);

/* ---------------------------
   decodeString (original: merMuAfLnEHfK_LPikPDjs$CE)
   - returns lookup strings from the encoded table
   - caches decoded values
   - uses an inner hex->bytes->XOR->text decoder
   --------------------------- */
function decodeString(encodedIndex, unusedArg) {
  var encodedTable = getEncodedStrings();
  return (
    (decodeString = function (adjustedIndex, innerUnused) {
      adjustedIndex =
        adjustedIndex -
        (0x3d * Math.ceil(parseInt(0x18)) +
          -parseInt(0x1) * 0x1 +
          -parseInt(0x4ee));
      var encodedValue = encodedTable[adjustedIndex];
      if (decodeString["initialized"] === undefined) {
        var hexXorDecode = function (hexText) {
          var xorKey =
              (Math.ceil(0x10e0) + -parseInt(0x153a) + 0x71b) &
              (parseInt(0x394) + 0x1cdb + Math.trunc(-parseInt(0x1f70))),
            byteArray = new Uint8Array(
              hexText["match"](/.{1,2}/g)["map"]((hexPair) =>
                parseInt(
                  hexPair,
                  parseFloat(-parseInt(0x1f4a)) +
                    parseInt(0x3) * parseFloat(parseInt(0x5c1)) +
                    0xe17
                )
              )
            ),
            xoredArray = byteArray["map"]((b) => b ^ xorKey),
            textDecoder = new TextDecoder(),
            decodedString = textDecoder["decode"](xoredArray);
          return decodedString;
        };
        (decodeString["hexDecode"] = hexXorDecode),
          (encodedIndex = arguments),
          (decodeString["initialized"] = !![]);
      }
      var offsetValue =
          encodedTable[
            -parseInt(0x17b9) * parseInt(0x1) +
              Math.floor(0x1768) +
              Math.trunc(parseInt(0x1)) * Math.max(parseInt(0x51), 0x51)
          ],
        lookupPosition = adjustedIndex + offsetValue,
        cachedValue = encodedIndex[lookupPosition];
      return (
        !cachedValue
          ? (decodeString["hadFallback"] === undefined &&
              (decodeString["hadFallback"] = !![]),
            (encodedValue = decodeString["hexDecode"](encodedValue)),
            (encodedIndex[lookupPosition] = encodedValue))
          : (encodedValue = cachedValue),
        encodedValue
      );
    }),
    decodeString(encodedIndex, unusedArg)
  );
}

/* ---------------------------
   Sentinel VM (original class SentinelVM)
   - internal property keys are still referenced dynamically via lookup(...)
     (I preserved that exactly; only local JS identifiers got readable names)
   --------------------------- */
class SentinelVM {
  constructor() {
    var lookupFn = decodeString;
    (this[lookupFn(0xc9)] = []),
      (this[lookupFn(0xe5)] = {}),
      (this[lookupFn(0xcf)] = new Array(
        -parseInt(0x21c) * 0x2 + -parseInt(0x1099) + -0x15d1 * -parseInt(0x1)
      )[lookupFn(0xe7)](
        -0x1f37 + -parseInt(0xaa9) * 0x1 + parseInt(0x29e0)
      )),
      (this[lookupFn(0xd7)] = {
        0x1: lookupFn(0xe8),
        0x2: lookupFn(0xe3),
        0x3: lookupFn(0xd4),
        0x4: lookupFn(0xd5),
        0x5: lookupFn(0xec),
        0x6: lookupFn(0xd6),
        0x7: lookupFn(0xf1),
        0x8: lookupFn(0xe6),
        0x9: lookupFn(0xe4),
        0xa: lookupFn(0xf9),
        0xb: lookupFn(0xf6),
        0xc: lookupFn(0xfa),
      });
  }

  [lookup(0xde)](program) {
    var lookupFn = lookup;
    var ip =
        -0x2f * Number(-parseInt(0x5e)) +
        parseFloat(parseInt(0x2108)) +
        0x52 * -0x9d,
      result = null;
    var lookupFn1 = lookupFn(0xdf);
    var lookupFn2 = lookupFn(0xd9);
    if (
      typeof window === lookupFn2 ||
      !navigator[lookupFn1]
    ) {
      return btoa(lookupFn(0xed));
    }
    while (ip < program[lookupFn(0xfd)]) {
      var opcode = program[ip++];
      switch (opcode) {
        case Math.floor(0x8) * parseInt(-parseInt(0x33f)) +
          Math.trunc(0x9ba) +
          parseInt(0x1048):
        //   if (
        //     !document[lookupFn(0xdd)] ||
        //     !window[lookupFn(0xcd)]
        //   )
            // return btoa(lookupFn(0xea));
          break;
        case -0x4d * parseInt(0x5f) + 0x2 * -0x59f + parseInt(0x27d2):
          this[lookupFn(0xe5)][lookupFn(0xd0)] =
            program[ip++];
          break;
        case 0x39a * parseInt(-0x6) +
          parseInt(0x1a6) * Math.floor(0x3) +
          parseFloat(0x184) * 0xb:
          this[lookupFn(0xc9)][lookupFn(0xe2)](
            this[lookupFn(0xe5)][lookupFn(0xd0)]
          );
          break;
        case -0x1351 +
          parseInt(0x6) * -parseInt(0x657) +
          Math.floor(-parseInt(0x419)) * -parseInt(0xe):
          this[lookupFn(0xe5)][lookupFn(0xd0)] =
            this[lookupFn(0xc9)][
              lookupFn(0xf2)
            ]();
          break;
        case -parseInt(0x8b1) + Math.ceil(0x346) + Math.ceil(parseInt(0x56f)):
          this[lookupFn(0xe5)][lookupFn(0xd0)] =
            this[lookupFn(0xe5)][
              lookupFn(0xd0)
            ][lookupFn(0xd8)]();
          break;
        case parseInt(0x2382) +
          parseInt(0xb8e) +
          Number(0x1) * Math.ceil(-0x2f0b):
          var pushValue = program[ip++];
          this[lookupFn(0xe5)][lookupFn(0xd0)] =
            this[lookupFn(0xe5)][
              lookupFn(0xd0)
            ][lookupFn(0xe1)](pushValue);
          break;
        case -0x6b * parseFloat(-parseInt(0x14)) +
          0x49 * Math.max(-0x49, -parseInt(0x49)) +
          parseInt(0x9) * Math.max(parseInt(0x163), parseInt(0x163)):
          Array[lookupFn(0xda)](
            this[lookupFn(0xe5)][lookupFn(0xd0)]
          )
            ? (this[lookupFn(0xe5)][
                lookupFn(0xd0)
              ] =
                this[lookupFn(0xe5)][
                  lookupFn(0xd0)
                ][lookupFn(0xd1)]())
            : (this[lookupFn(0xe5)][
                lookupFn(0xd0)
              ] = this[lookupFn(0xe5)][
                lookupFn(0xd0)
              ]
                [lookupFn(0xe1)]("")
                [lookupFn(0xd1)]()
                [lookupFn(0xfb)](""));
          break;
        case Math.ceil(0x31) * parseFloat(-0x97) +
          0x467 +
          Math.ceil(-parseInt(0x1887)) * Math.max(-0x1, -0x1):
          var replaceArg = program[ip++];
          this[lookupFn(0xe5)][lookupFn(0xd0)] =
            this[lookupFn(0xe5)][
              lookupFn(0xd0)
            ][lookupFn(0xfb)](replaceArg);
          break;
        case Math.trunc(parseInt(0xce7)) +
          -0x1b72 +
          Math.trunc(parseInt(0xe93)):
          try {
            this[lookupFn(0xe5)][
              lookupFn(0xd0)
            ] = btoa(
              this[lookupFn(0xe5)][
                lookupFn(0xd0)
              ]
            );
          } catch (err) {
            return btoa(lookupFn(0xe0));
          }
          break;
        case 0x1b7e + parseFloat(-parseInt(0x157c)) + -parseInt(0x5f9):
          (result =
            this[lookupFn(0xe5)][
              lookupFn(0xd0)
            ]),
            (ip =
              program[lookupFn(0xfd)]);
          break;
        case 0x1 * -0xb3 +
          -0x6 * -parseInt(0x223) +
          parseInt(0x4) * parseInt(-parseInt(0x305)):
          var xorValue = program[ip++];
          this[lookupFn(0xe5)][lookupFn(0xd0)] =
            this[lookupFn(0xe5)][
              lookupFn(0xd0)
            ] ^
            xorValue;
          break;
        case parseInt(0x65f) +
          parseInt(-parseInt(0x1)) * 0x5ce +
          Number(-parseInt(0x85)):
          var appendValue = program[ip++];
          this[lookupFn(0xe5)][lookupFn(0xd0)] =
            this[lookupFn(0xe5)][
              lookupFn(0xd0)
            ] + appendValue;
          break;
        default:
          return btoa(lookupFn(0xf7));
      }
    }
    return result;
  }
}
(function () {
  var lookupFn = lookup,
    startTime = Date[lookupFn(0xcc)]();
  debugger;
  if (
    Date[lookupFn(0xcc)]() - startTime >
    -0x2 * Math.trunc(-0x20) + -0x23a8 + 0x74 * Math.trunc(parseInt(0x4f))
  ) {
    window[lookupFn(0xca)] = () => btoa(lookupFn(0xef));
    return;
  }
})();
function solve(inputValue) {
  var inputValue = Number(parseInt(inputValue));
  if (
    typeof inputValue !== 'number' ||
    inputValue <
      -parseInt(0x1) * parseInt(0x4f03) +
        0x17d97 +
        -parseInt(0xa) * Number(-parseInt(0x8ce)) ||
    inputValue >
      -parseInt(0x1) * -0x2989b +
        Number(parseInt(0x1fe5)) * parseInt(0x9) +
        -0xb8a97 * parseInt(-0x1)
  )
    return btoa('invalid_input');
  var remainder =
    inputValue %
    (-parseInt(0x1ea4) + -0x1 * -parseInt(0x688) + -0x701 * -parseInt(0x4));
  var programArray;
//   throw `InputValue: ${inputValue}, Remainder: ${remainder}`;
  var conditionFound = false;
  if (remainder < 333) {
    conditionFound = true;
    programArray = [
      Math.max(-parseInt(0x7), -0x7) * -0x1cf +
        -parseInt(0x14db) * Number(0x1) +
        0x83c,
      parseInt(0x59) * -parseInt(0x43) + Number(-0x13a7) + parseInt(0x2af3),
      inputValue,
      0xf19 * -0x1 +
        -parseInt(0x50) * -0x72 +
        -parseInt(0x1483) * Math.floor(0x1),
      parseInt(0x1018) + Number(parseInt(0x2295)) + parseInt(0x1954) * -0x2,
      "",
      parseInt(0x1a00) +
        0x1eef +
        Math.max(-parseInt(0x38e9), -parseInt(0x38e9)),
      -0x171e + parseFloat(-parseInt(0x12a0)) + parseInt(0x29c5),
      "",
      Math.floor(-parseInt(0x544)) +
        -parseInt(0x41) * -0x25 +
        Math.floor(-0x1) * Number(0x419),
      parseInt(-parseInt(0x2245)) + 0x19ab + parseFloat(0x8a3),
    ];
}
  if (!conditionFound) {
    remainder < 666
      ? (programArray = [
          -parseInt(0x1255) * parseInt(0x1) +
            parseInt(0x1438) +
            parseInt(parseInt(0x1d9)) * parseFloat(-parseInt(0x1)),
          -0x16f8 +
            -0x1ea7 +
            Math.max(parseInt(0x18), parseInt(0x18)) * parseInt(0x23c),
          inputValue,
          0x1 * Math.trunc(-0x9ee) +
            Math.floor(-0x20f2) +
            Math.ceil(-0xb7) * -0x3c,
          Math.ceil(-parseInt(0x1bc6)) + 0x180d + parseInt(0x3c1),
          -parseInt(0x1225) * Math.ceil(0x1) +
            Math.trunc(-0x1) * -parseInt(0x15cd) +
            Math.trunc(-parseInt(0x39f)),
        ])
      : (programArray = [
          parseInt(0x24cb) + -0x39c + -parseInt(0x2125),
          -0x219 * Math.trunc(0x7) +
            0x522 +
            Math.trunc(0x98e) * Math.floor(0x1),
          inputValue,
          Math.trunc(0x69b) * 0x2 +
            0x127 * parseInt(0x17) +
            parseInt(-0x27b3) * parseInt(0x1),
          0x5 * parseInt(0x5dd) +
            -parseInt(0x19b) * parseFloat(-0xb) +
            -parseInt(0x2ef4),
          -parseInt(0x1) * -parseInt(0x225b) +
            Math.trunc(parseInt(0x422)) +
            -0x2675,
          -parseInt(0xb3b) +
            -0x1 * Math.ceil(-parseInt(0xffc)) +
            Math.floor(-0x4b8),
        ]);
    }
  var vm = new SentinelVM();
  return vm['execute'](programArray);
}

function getEncodedStrings() {
  var encodedList = [
    "b5ae92b5b3a8afa6",
    "b4afa5a4a7a8afa4a5",
    "a8b280b3b3a0b8",
    "f0f9f7f192b98084b8ab",
    "f0f3f3f0f4a8a691a4b5b1",
    "b0b4a4b3b892a4ada4a2b5aeb3",
    "a4b9a4a2b4b5a4",
    "b4b2a4b380a6a4afb5",
    "a4afa2aea5a8afa69ea4b3b3aeb3",
    "b2b1ada8b5",
    "b1b4b2a9",
    "91949289",
    "938495",
    "b3a4a6a8b2b5a4b3b2",
    "83f7f5",
    "a7a8adad",
    "8d8e8085",
    "f0f8f0f9f0f2f3b3999bb9a3b9",
    "a8afb7a0ada8a59ea4afb7a8b3aeafaca4afb5",
    "f3f5f4f7f9f98d82b7b19597",
    "92918d8895",
    "afa8a2a49eb5b3b89ea3aeb5",
    "f8f9b993a782b098",
    "a5a4a3b4a6a6a4b39ea5a4b5a4a2b5a4a5",
    "f4f2f8f9f5f1a08cb49698b3",
    "8b8e888f",
    "b1aeb1",
    "f3f3f7f5f6f4f3f08f9397adac98",
    "f0f8f18aaeb996b289",
    "f8869bb1b9a093",
    "998e93",
    "a8afb7a0ada8a59eaeb1a2aea5a4",
    "a8afb7a0ada8a59ea8afb1b4b5",
    "848f979e828984828a",
    "808585",
    "abaea8af",
    "f3f6f8f1b498b28bb68a",
    "ada4afa6b5a9",
    "b2b5a0a2aa",
    "b2aeadb7a4",
    "f0f0f4f98b8ca3ac8caf",
    "afaeb6",
    "a7a4b5a2a9",
    "f0f1f6f2f1f9f2a390928b968c",
    "aca4acaeb3b8",
    "a0a2a2",
    "b3a4b7a4b3b2a4",
    "f7f1a895a089a2a9",
    "afb4aca3a4b3",
    "918e91",
    "929593",
    "938497",
    "aeb1a2aea5a4b2",
  ];
  getEncodedStrings = function () {
    return encodedList;
  };
  return getEncodedStrings();
}

window[lookup(0xca)] = solve;


// if (!inBrowser) {
//     var text = solve(350001);
//     console.log(text);
// }

