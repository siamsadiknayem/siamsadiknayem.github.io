---
layout: page
prose: true
permalink: /trainer-kit/
nav: trainer-kit
title: 8085 / 8086 Trainer Kit Simulator
lede: A microprocessor trainer kit that runs in your web browser. Write assembly programs for the Intel 8085 or 8086, run them step by step, and watch the registers, memory, LEDs, display and peripherals respond. There is nothing to install.
description: Free browser-based 8085 and 8086 microprocessor trainer kit simulator with a step-by-step guide, sample programs (addition, subtraction, multiplication, loops) and the kit's I/O map. For CSE 2203 Microprocessor and Assembly Language students.
image: /files/images/trainer-kit/simulator-overview.jpg
# Button text for the "Copy" buttons on the code samples (assets/js/copy-code.js)
copy_code:
  label: Copy
  done: Copied
# The simulator itself is a single file: trainer-kit/simulator/index.html
---

<p class="buttons">
  <a class="btn btn--primary" href="{{ '/trainer-kit/simulator/' | relative_url }}" target="_blank" rel="noopener" aria-label="Open the trainer kit simulator (opens in a new tab)">Open the simulator ↗</a>
  <a class="btn" href="#quick-start">Quick start</a>
  <a class="btn" href="#sample-programs">Sample programs</a>
  <a class="btn" href="#io-map">I/O map</a>
</p>

Tip: open the simulator in its own tab and keep this guide beside it. It works best on a laptop or desktop. A phone works too, but the screen is cramped. It was prepared for students of [CSE 2203 Microprocessor and Assembly Language]({{ '/courses/cse2203/' | relative_url }}), and anyone is welcome to use it.

<figure>
  <img src="{{ '/files/images/trainer-kit/simulator-overview.jpg' | relative_url }}" alt="The simulator in 8086 mode. Left: a green trainer-kit board with chips, an eight-digit seven-segment display showing 8086, a row of eight red LEDs and a 32-key keypad. Right: the lesson menu and the assembled program listing." width="1600" height="1059" loading="lazy">
  <figcaption>The simulator in 8086 mode: the kit board on the left, the program editor on the right.</figcaption>
</figure>

## On this page

<ul class="toc">
  <li><a href="#whats-on-the-screen">1. What's on the screen</a></li>
  <li><a href="#quick-start">2. Quick start in five steps</a></li>
  <li><a href="#sample-programs">3. Sample programs</a></li>
  <li><a href="#keypad">4. Entering a program with the keypad</a></li>
  <li><a href="#rules">5. Rules for writing programs</a></li>
  <li><a href="#debugging">6. Finding mistakes</a></li>
  <li><a href="#lessons">7. Built-in lesson programs</a></li>
  <li><a href="#io-map">8. I/O map and interrupts</a></li>
  <li><a href="#errors">9. Common errors and fixes</a></li>
</ul>

## 1. What's on the screen {#whats-on-the-screen}

- **Top bar:** choose the processor (**8085** or **8086**), then **Assemble & load**, **Run**, **Step**, **Stop** and **Reset**. The speed menu slows a program down so you can watch it. The status message on the right tells you what the kit is doing.
- **Kit board (left):** the chips light up when your program uses them. Below them are the seven-segment display, the eight GPIO LEDs on port 00H and the hexadecimal keypad.
- **Peripheral tabs (below the board):** GPIO and 8255, the 8253 timer, interrupts and the 8259, the serial terminal, the ADC and DAC (with an oscilloscope), and the I/O map.
- **Lesson program (right):** ready-made example programs. Pick **My program** to write your own.
- **Program:** the **Source** tab is where you type. The **Listing** tab shows each line's address and machine code after assembling.
- **Registers and flags:** the current register values. A register that just changed is highlighted.
- **Memory:** a hex dump, or a disassembly, of any address.

When the page first opens, a demo program starts running on its own. Press **Stop** before you begin.

## 2. Quick start in five steps {#quick-start}

1. **Open the simulator** and press **Stop**.
2. **Pick the processor** in the top bar: **8085** or **8086**.
3. In **Lesson program**, choose **My program (saved in this browser)**. Clear the Source box (<kbd>Ctrl</kbd>+<kbd>A</kbd>, then <kbd>Delete</kbd>) and type or paste your program. One of the samples below is a good start.
4. Press **Assemble & load** (or <kbd>Ctrl</kbd>+<kbd>Enter</kbd>). A green message means the program is now in memory. A red message lists the errors: click one to jump to that line.
5. Press **Run** (<kbd>F5</kbd>) to run the whole program, or **Step** (<kbd>F10</kbd>) to run one instruction at a time. Then check the LEDs, the registers and memory.

If you edit the program, press **Assemble & load** again. Run does not pick up changes on its own.

## 3. Sample programs {#sample-programs}

Each sample below has been run in the simulator, and the results given are the ones it produces. Use the **Copy** button on each code box, paste into the Source box, then assemble and run.

### Sample 1 · Add two numbers (8085)

Select **8085** first.

```text
; My first 8085 program: add two numbers, show the sum on the LEDs
        ORG 8000H
        MVI A,25H       ; A <- 25H
        MVI B,17H       ; B <- 17H
        ADD B           ; A <- A + B = 3CH
        OUT 00H         ; show A on the GPIO LEDs
        STA 8100H       ; also store it in memory
        RST 1           ; back to the monitor
```

**What you should see:**

- The status bar says *RST 1 — back to monitor*.
- **A = 3C**. The LEDs show 0011 1100: LEDs 5, 4, 3 and 2 are lit.
- In the Memory panel, type `8100` in the address box and press <kbd>Enter</kbd>. The first byte is **3C**.
- Flags: CY = 0 (no carry), Z = 0 (the result is not zero), P = 1 (3CH has four 1-bits, an even number).

**Try this:**

- Press **Step** instead of Run, and watch A and B change one instruction at a time. Assemble again first, to start from the top.
- Change `MVI B,17H` to `MVI B,0E0H`. Now 25H + E0H = 105H, which does not fit in 8 bits, so A = **05** and **CY = 1**.
- Change `ADD B` to `SUB B` for **subtraction**: 25H − 17H gives A = **0E**. Try `MVI B,30H` with `SUB B`: you get A = **F5**, with CY = 1 (a borrow) and S = 1.

### Sample 2 · Add two numbers (8086)

Select **8086** first.

```text
; My first 8086 program: add two numbers, show the sum on the LEDs
        ORG 0400H
        MOV AL,25H      ; AL <- 25H
        MOV BL,17H      ; BL <- 17H
        ADD AL,BL       ; AL <- AL + BL = 3CH
        OUT 00H,AL      ; show AL on the GPIO LEDs
        INT 3           ; back to the monitor
```

**What you should see:** *INT 3 — back to monitor* in the status bar, **AX = 003C**, **BX = 0017**, and the same LED pattern as Sample 1.

Notice the differences from the 8085. Programs start at **0400H**, the registers are 16 bits wide (AL is the low half of AX), and a program ends with **INT 3**.

### Sample 3 · Add two numbers stored in memory (8085, built-in lesson)

This one is already in the kit. Select **8085**, then choose lesson **1 · Add two 8-bit numbers**. It assembles automatically. Press **Run**.

The program reads two bytes from 8050H and 8051H. It stores the sum at 8052H and the carry at 8053H. With the test data 9AH + 89H = 123H, memory shows **8052H = 23** and **8053H = 01**.

To add your own numbers, change the data line at the bottom (`DB 9AH, 89H`), then **Assemble & load** and **Run**. For example, `DB 45H, 32H` gives **77** and **00**.

There is a second way, which works like a real kit. In the Memory panel, click the byte at 8050H and type `45`, then type `32` (the cursor moves on by itself). Press **Reset**, then **Run**. Reset leaves memory as it is and puts the program counter back at 8000H.

The 8086 version is lesson **1 · Add two 16-bit numbers**: A123H + 7F45H = 12068H, so SUM = **2068H** and CARRY = **01**.

### Sample 4 · Sum of a list with a loop (8086)

```text
; Sum of five bytes (8086). Result in AX and on the LEDs.
        ORG 0400H
        MOV AX,0
        MOV DS,AX
        MOV SI,OFFSET LIST  ; SI points to the first byte
        MOV CX,5            ; five numbers
        MOV AX,0            ; running total
NEXT:   ADD AL,[SI]         ; add one byte
        ADC AH,0            ; keep the carry in AH
        INC SI
        LOOP NEXT           ; CX = CX - 1, repeat until 0
        MOV [TOTAL],AX
        OUT 00H,AL          ; low byte on the LEDs
        INT 3

LIST    DB 12H, 34H, 56H, 78H, 9AH
TOTAL   DW ?
```

**What you should see:** 12H + 34H + 56H + 78H + 9AH = 1AEH, so **AX = 01AE** and the LEDs show **AE** (1010 1110). Step through it and watch **CX** count down from 5 and **SI** move along the list. `LOOP` does both jobs: it subtracts 1 from CX and jumps back while CX is not zero.

### Sample 5 · Multiplication (8086)

```text
; Multiply two 8-bit numbers (8086): AX = AL x BL
        ORG 0400H
        MOV AL,0C8H     ; 200
        MOV BL,05H      ; 5
        MUL BL          ; AX = 200 x 5 = 1000 = 03E8H
        OUT 00H,AL      ; low byte E8H on the LEDs
        INT 3
```

**What you should see:** **AX = 03E8** (1000 in decimal). CF and OF are both **1**, because the answer needs the upper byte (AH is not zero). Note the leading zero in `0C8H`: see the [number rules](#rules).

## 4. Entering a program with the keypad {#keypad}

On a real trainer kit there is no assembler. You key in the machine code byte by byte. The simulator's keypad works the same way. Here is Sample 1 as machine code for the **8085**. These are the same bytes the **Listing** tab shows.

| Address | Machine code | Instruction |
|---|---|---|
| 8000 | 3E 25 | MVI A,25H |
| 8002 | 06 17 | MVI B,17H |
| 8004 | 80 | ADD B |
| 8005 | D3 00 | OUT 00H |
| 8007 | CF | RST 1 |

1. Press **Reset** on the keypad. The display shows *8085*.
2. Press <kbd>ADDR</kbd> and type <kbd>8</kbd> <kbd>0</kbd> <kbd>0</kbd> <kbd>0</kbd>. The display shows the address and the byte stored there.
3. Press <kbd>DATA</kbd> and type <kbd>3</kbd> <kbd>E</kbd>.
4. Press <kbd>+</kbd> to move to the next address, then type <kbd>2</kbd> <kbd>5</kbd>.
5. Carry on the same way: <kbd>+</kbd> <kbd>0</kbd><kbd>6</kbd> · <kbd>+</kbd> <kbd>1</kbd><kbd>7</kbd> · <kbd>+</kbd> <kbd>8</kbd><kbd>0</kbd> · <kbd>+</kbd> <kbd>D</kbd><kbd>3</kbd> · <kbd>+</kbd> <kbd>0</kbd><kbd>0</kbd> · <kbd>+</kbd> <kbd>C</kbd><kbd>F</kbd>.
6. To run it, press <kbd>ADDR</kbd>, type <kbd>8</kbd> <kbd>0</kbd> <kbd>0</kbd> <kbd>0</kbd> again, then press <kbd>GO</kbd>. The LEDs show 3CH.
7. To check a register, press <kbd>REG</kbd> then <kbd>A</kbd>. The display shows A = 3C. Use <kbd>+</kbd> and <kbd>−</kbd> to step through the other registers.

Use <kbd>−</kbd> to go back an address if you make a typing mistake. To trace instead of run, press <kbd>STEP</kbd> in place of <kbd>GO</kbd>; each press runs one instruction.

**On the 8086**, start at <kbd>ADDR</kbd> <kbd>0</kbd><kbd>4</kbd><kbd>0</kbd><kbd>0</kbd> and key in Sample 2: `B0 25 B3 17 02 C3 E6 00 CC`. On the 8086 keypad, <kbd>REG</kbd> followed by <kbd>0</kbd> shows AX, <kbd>1</kbd> BX, <kbd>2</kbd> CX and <kbd>3</kbd> DX. The small label above each key tells you which register it shows.

You can also use your computer keyboard. Click on the kit board first, then use the hex keys <kbd>0</kbd>–<kbd>F</kbd>, <kbd>Space</kbd> = ADDR, <kbd>Enter</kbd> = DATA, <kbd>+</kbd> / <kbd>−</kbd>, <kbd>G</kbd> = GO, <kbd>S</kbd> = STEP and <kbd>R</kbd> = REG.

Choosing a lesson from the menu clears memory, so key in your bytes after choosing it, not before.

## 5. Rules for writing programs {#rules}

<div class="table-scroll" markdown="1">

| | 8085 kit | 8086 kit |
|---|---|---|
| Where your program starts | `ORG 8000H` (user RAM) | `ORG 0400H` (segment 0000) |
| How to end a program | `RST 1`, or `HLT` | `INT 3`, or `HLT` |
| Output to the LEDs | `OUT 00H` (sends A) | `OUT 00H,AL` |
| Read the switches | `IN 00H` (into A) | `IN AL,00H` |
| I/O port addresses | consecutive: 10H, 11H, 12H, 13H | **even only**: 10H, 12H, 14H, 16H |
| Ports above FFH | — | `MOV DX,port` then `OUT DX,AL` |

</div>

**Numbers**

- Hexadecimal numbers end in **H**: `25H`, `8000H`.
- A hex number **must start with a digit**. Write `0FFH`, not `FFH`. Without the 0, the assembler reads FFH as a label name.
- Binary numbers end in **B** (`1010B`). Plain numbers are decimal (`100`). A character in quotes gives its ASCII code (`'A'` = 41H).

**Labels and comments**

- Everything after `;` is a comment.
- Labels for jumps end with a colon: `NEXT:`.
- On the 8086, variables are written without a colon: `NUM1 DW 1234H`.

**Directives**

| Directive | Meaning |
|---|---|
| `ORG` | Where the following code or data goes. |
| `EQU` | Gives a name to a number: `PA EQU 10H`. |
| `DB` / `DW` | Define bytes / define words (16-bit). |
| `DS n` | Reserve n bytes (8085 only). |
| `DUP` | Repeat a value: `DB 14 DUP(0)`. |
| `OFFSET` | The address of a variable. |
| `BYTE PTR` / `WORD PTR` | The operand size, when the assembler cannot work it out. |

MASM / emu8086-style programs with `SEGMENT`, `ASSUME` and `END START` also work (see lesson 13). The simulator answers `INT 21H` functions 01H, 02H, 09H and 4CH through the Serial tab.

## 6. Finding mistakes {#debugging}

- **Step** (<kbd>F10</kbd>) runs one instruction. The next instruction is shown under the registers, and changed registers are highlighted.
- **Breakpoints:** open the **Listing** tab and click in the narrow column at the left of a line. A red dot appears. **Run** stops when it reaches that line.
- **Slow motion:** set the speed menu to *1/10 speed*, *1/100 speed* or *Animate (4 steps/s)*.
- **Change a value:** click any register box, type a new hex value and press <kbd>Enter</kbd>. Click a flag to flip it.
- **Memory:** type an address in the box, then click any byte and type two hex digits to change it. **Disassembly** turns the bytes back into instructions. **Go to PC** and **Go to SP** jump to the program counter and the stack.
- **I/O map tab → Last I/O cycles:** every IN and OUT your program made, with the port, the data and the device.
- **Timing:** the counter next to *Registers and flags* shows the T-states and the time, so you can check a delay loop's length.

## 7. Built-in lesson programs {#lessons}

Pick these from the **Lesson program** menu. Each one assembles itself, and most open the peripheral tab you need to watch.

<div class="table-scroll" markdown="1">

| 8085 lesson | What it teaches |
|---|---|
| 1 · Add two 8-bit numbers | LDA, ADD, JNC, STA; carry handling |
| 2 · Binary counter on LEDs | OUT, CALL, and a 100 ms software delay |
| 3 · Largest number in a block | a loop with a counter, CMP M |
| 4 · 8255: switches to LEDs | the 8255 control word (82H), mode 0 |
| 5 · Seven-segment message | segment codes on the display |
| 6 · RST 7.5 timer interrupt | SIM, EI, an interrupt service routine |
| 7 · 8253 tone on the speaker | counter 2 in mode 3 (square wave) |
| 8 · 8251 serial hello and echo | USART mode and command words, polling |
| 9 · DAC triangle wave | DAC0800 output on the oscilloscope |
| 10 · ADC0809 to LEDs | start a conversion, poll EOC |
| 11 · Stepper motor on port C | full-step sequence 03, 06, 0C, 09 |

| 8086 lesson | What it teaches |
|---|---|
| 1 · Add two 16-bit numbers | direct addressing, ADC |
| 2 · Running light on LEDs | ROL, LOOP delay |
| 3 · String copy and compare | REP MOVSB, REPE CMPSB |
| 4 · 8255: switches to LEDs | the 8255 at even port addresses |
| 5 · Display "CAFE8086" with XLAT | look-up tables, OUT DX,AL |
| 6 · 10 ms tick interrupt (INTR) | the interrupt vector table, IRET |
| 7 · 8259 + 8253 timer interrupt | ICW1, ICW2, ICW4, OCW1 and EOI |
| 8 · Play a scale on the 8253 | changing the counter divisor |
| 9 · 8250 UART hello and echo | baud-rate divisor, LSR polling |
| 10 · DAC sine wave from a table | based-indexed addressing [BX+SI] |
| 11 · ADC bar graph | SHR with CL, RCL |
| 12 · Bubble sort | nested loops, CMP, XCHG |
| 13 · MASM-style program with INT 21H | SEGMENT / ASSUME syntax, DOS-style I/O |

</div>

For the tone and scale lessons, tick **Speaker on OUT2 (sound)** in the 8253 tab to hear the output.

## 8. I/O map and interrupts {#io-map}

<div class="table-scroll" markdown="1">

| Device | 8085 ports | 8086 ports | Registers |
|---|---|---|---|
| GPIO (8 LEDs out, 8 switches in) | 00H | 00H | write: LEDs · read: switches |
| 8255 PPI | 10H–13H | 10H, 12H, 14H, 16H | Port A, Port B, Port C, control |
| 8253 timer | 20H–23H | 20H, 22H, 24H, 26H | counters 0, 1, 2, control |
| 8259 interrupt controller | 30H, 31H | 30H, 32H | A0 = 0, A0 = 1 |
| 8250 UART | 40H–47H | 40H–4EH (even) | THR/RBR … scratch |
| 8251 USART | 50H, 51H | 50H, 52H | data, control/status |
| ADC0809 | 60H, 61H | 60H, 62H | start/result, status (bit 0 = EOC) |
| DAC0800 | 70H | 70H | output level 00–FFH (0–5 V) |
| Display digits 0–7 | 80H–87H | 80H, 82H … 8EH | segment pattern per digit |

</div>

**Interrupt wiring:**

- The 8253 timer runs from a 1 MHz clock. Its OUT0 is wired to 8259 IR0.
- 8259 inputs: IR1 is a 10 ms tick, IR2 the 8250 UART, IR3 the ADC end-of-conversion. IR4–IR7 are buttons in the Interrupts tab.
- With the **10 ms tick** switch on, the tick drives RST 7.5 on the 8085, or INTR (type 08H) on the 8086.
- The keypad <kbd>INTR</kbd> key pulses TRAP on the 8085, or NMI on the 8086.

**Seven-segment codes** (bit 0 = segment a … bit 6 = g, bit 7 = decimal point):

<div class="table-scroll" markdown="1">

| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | b | C | d | E | F |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 3F | 06 | 5B | 4F | 66 | 6D | 7D | 07 | 7F | 6F | 77 | 7C | 39 | 5E | 79 | 71 |

</div>

These addresses belong to this simulator. The trainer kit in your lab may use different port addresses, so always check its manual.

## 9. Common errors and fixes {#errors}

| Message or problem | What to do |
|---|---|
| *Undefined symbol: FFH* | Hex numbers must start with a digit: write `0FFH`. |
| *Invalid operands "AL,5" for MOV* | You are writing 8086 code with the 8085 selected, or the other way round. Check the processor switch. |
| *Unknown instruction* | Check the spelling. Each processor has its own instruction names, e.g. `MVI` on the 8085 but `MOV` on the 8086. |
| *Operand size unknown — add BYTE PTR or WORD PTR* | Write `MOV BYTE PTR [SI],5` so the assembler knows the size. |
| *8086 shifts/rotates take a count of 1 or CL* | Use `MOV CL,3` and then `SHL AL,CL`. |
| *Port number above FFH* | Put the port in DX: `MOV DX,300H` then `OUT DX,AL`. |
| *Port … is not decoded on the 8086 kit (odd address …)* | On the 8086 kit, I/O ports are at even addresses only. |
| *PUSH immediate is not available on the 8086* | Load the value into a register first, then `PUSH` the register. |
| *… conditional jumps reach only −128..+127* | The jump target is too far. Jump over a `JMP` with the opposite condition. |
| The program never stops | End it with `RST 1` (8085) or `INT 3` (8086), or press **Stop**. |
| I changed the code but nothing changed | Press **Assemble & load** again. |
| No sound | Tick **Speaker on OUT2** in the 8253 tab. |

Your own program is saved in this browser under **My program**. It stays there for next time, but it is not saved anywhere else. Press **Copy** above the editor and keep a copy in a file.

---

<p class="small secondary">Developed by <strong>Siam Sadik Nayem</strong>, Lecturer, Dept. of CSE, Bangladesh University, and Adjunct Lecturer, Dept. of EEE, Southeast University. Questions or a bug to report? <a href="{% include email-href.html subject="8085/8086 Trainer Kit Simulator" %}" target="_blank" rel="noopener" aria-label="Email Siam Sadik Nayem (opens in a new tab)">Email me</a>.</p>
