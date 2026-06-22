const KEYBOARD_COORDS: Record<string, { r: number; c: number }> = {
  // Row 0
  '1': { r: 0, c: 0 }, '2': { r: 0, c: 1 }, '3': { r: 0, c: 2 }, '4': { r: 0, c: 3 }, '5': { r: 0, c: 4 },
  '6': { r: 0, c: 5 }, '7': { r: 0, c: 6 }, '8': { r: 0, c: 7 }, '9': { r: 0, c: 8 }, '0': { r: 0, c: 9 },
  '-': { r: 0, c: 10 }, '=': { r: 0, c: 11 },
  '!': { r: 0, c: 0 }, '@': { r: 0, c: 1 }, '#': { r: 0, c: 2 }, '$': { r: 0, c: 3 }, '%': { r: 0, c: 4 },
  '^': { r: 0, c: 5 }, '&': { r: 0, c: 6 }, '*': { r: 0, c: 7 }, '(': { r: 0, c: 8 }, ')': { r: 0, c: 9 },
  '_': { r: 0, c: 10 }, '+': { r: 0, c: 11 },

  // Row 1
  'q': { r: 1, c: 0.5 }, 'w': { r: 1, c: 1.5 }, 'e': { r: 1, c: 2.5 }, 'r': { r: 1, c: 3.5 }, 't': { r: 1, c: 4.5 },
  'y': { r: 1, c: 5.5 }, 'u': { r: 1, c: 6.5 }, 'i': { r: 1, c: 7.5 }, 'o': { r: 1, c: 8.5 }, 'p': { r: 1, c: 9.5 },
  '[': { r: 1, c: 10.5 }, ']': { r: 1, c: 11.5 }, '\\': { r: 1, c: 12.5 },
  'Q': { r: 1, c: 0.5 }, 'W': { r: 1, c: 1.5 }, 'E': { r: 1, c: 2.5 }, 'R': { r: 1, c: 3.5 }, 'T': { r: 1, c: 4.5 },
  'Y': { r: 1, c: 5.5 }, 'U': { r: 1, c: 6.5 }, 'I': { r: 1, c: 7.5 }, 'O': { r: 1, c: 8.5 }, 'P': { r: 1, c: 9.5 },
  '{': { r: 1, c: 10.5 }, '}': { r: 1, c: 11.5 }, '|': { r: 1, c: 12.5 },

  // Row 2
  'a': { r: 2, c: 0.75 }, 's': { r: 2, c: 1.75 }, 'd': { r: 2, c: 2.75 }, 'f': { r: 2, c: 3.75 }, 'g': { r: 2, c: 4.75 },
  'h': { r: 2, c: 5.75 }, 'j': { r: 2, c: 6.75 }, 'k': { r: 2, c: 7.75 }, 'l': { r: 2, c: 8.75 }, ';': { r: 2, c: 9.75 },
  "'": { r: 2, c: 10.75 },
  'A': { r: 2, c: 0.75 }, 'S': { r: 2, c: 1.75 }, 'D': { r: 2, c: 2.75 }, 'F': { r: 2, c: 3.75 }, 'G': { r: 2, c: 4.75 },
  'H': { r: 2, c: 5.75 }, 'J': { r: 2, c: 6.75 }, 'K': { r: 2, c: 7.75 }, 'L': { r: 2, c: 8.75 }, ':': { r: 2, c: 9.75 },
  '"': { r: 2, c: 10.75 },

  // Row 3
  'z': { r: 3, c: 1.25 }, 'x': { r: 3, c: 2.25 }, 'c': { r: 3, c: 3.25 }, 'v': { r: 3, c: 4.25 }, 'b': { r: 3, c: 5.25 },
  'n': { r: 3, c: 6.25 }, 'm': { r: 3, c: 7.25 }, ',': { r: 3, c: 8.25 }, '.': { r: 3, c: 9.25 }, '/': { r: 3, c: 10.25 },
  'Z': { r: 3, c: 1.25 }, 'X': { r: 3, c: 2.25 }, 'C': { r: 3, c: 3.25 }, 'V': { r: 3, c: 4.25 }, 'B': { r: 3, c: 5.25 },
  'N': { r: 3, c: 6.25 }, 'M': { r: 3, c: 7.25 }, '<': { r: 3, c: 8.25 }, '>': { r: 3, c: 9.25 }, '?': { r: 3, c: 10.25 },
  
  // Spacebar
  ' ': { r: 4, c: 4.5 }
};

export interface KeyboardWalkResult {
  pattern: string;
  startIndex: number;
  length: number;
}

export function detectKeyboardWalks(password: string): KeyboardWalkResult[] {
  if (password.length < 3) return [];

  const walks: KeyboardWalkResult[] = [];
  let currentWalk: string[] = [];
  let walkStartIndex = -1;

  for (let i = 0; i < password.length; i++) {
    const char = password[i];
    const coord = KEYBOARD_COORDS[char];

    if (!coord) {
      // Break current walk if character not in coordinates map
      if (currentWalk.length >= 3) {
        walks.push({
          pattern: currentWalk.join(''),
          startIndex: walkStartIndex,
          length: currentWalk.length
        });
      }
      currentWalk = [];
      walkStartIndex = -1;
      continue;
    }

    if (currentWalk.length === 0) {
      currentWalk.push(char);
      walkStartIndex = i;
    } else {
      const prevChar = currentWalk[currentWalk.length - 1];
      const prevCoord = KEYBOARD_COORDS[prevChar];
      
      const dr = Math.abs(coord.r - prevCoord.r);
      const dc = Math.abs(coord.c - prevCoord.c);
      // Euclidean distance of <= 1.5 indicates adjacent keys (horizontal, vertical, or diagonal)
      const distance = Math.sqrt(dr * dr + dc * dc);

      if (distance <= 1.5) {
        currentWalk.push(char);
      } else {
        if (currentWalk.length >= 3) {
          walks.push({
            pattern: currentWalk.join(''),
            startIndex: walkStartIndex,
            length: currentWalk.length
          });
        }
        currentWalk = [char];
        walkStartIndex = i;
      }
    }
  }

  // Push remaining walk if it meets minimum length
  if (currentWalk.length >= 3) {
    walks.push({
      pattern: currentWalk.join(''),
      startIndex: walkStartIndex,
      length: currentWalk.length
    });
  }

  return walks;
}
