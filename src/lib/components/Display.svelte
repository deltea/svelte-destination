<script lang="ts">
	import { letters } from "$lib/letters.js";

  const width = 120;
  const height = 16;
  const grid = Array.from({ length: height }, () => Array(width).fill(0));

  const text = "Hello World";
  text.split("").forEach((c, i) => {
    if (!Object.hasOwn(letters, c) || c === " ") return;

    const letter = letters[c];
    for (let col = 0; col < letter.length; col++) {
      for (let row = 0; row < letter[col].length; row++) {
        const char = letter[col][row];
        if (char === "#") {
          grid[col][row + i * 10 + 4] = 1;
          // grid[col + 1][row + i * 8 + 4] = 1;
          // grid[col - 1][row + i * 8 + 4] = 1;
          grid[col][row + i * 10 + 4 + 1] = 1;
          grid[col][row + i * 10 + 4 - 1] = 1;
        }
      }
    }
  });
</script>

<div class="flex flex-col gap-[1px]">
  {#each grid as row}
    <div class="flex gap-[1px]">
      {#each row as dot}
        <span
          data-on={dot}
          class="rounded-full size-2 data-[on=1]:shadow-[0_0_8px_0.5px_#FE9900] data-[on=1]:z-10 data-[on=1]:bg-radial from-yellow-200 from-20% via-amber-500 to-transparent bg-stone-800"
        ></span>
      {/each}
    </div>
  {/each}
</div>
