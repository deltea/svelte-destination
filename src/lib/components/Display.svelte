<script lang="ts">
	import { letters } from "$lib/letters.js";
	import { onMount } from "svelte";

  let {
    text = "destination",
    centered = false,
    scrollDelay = 50,
    gap = 1,
    padding = { x: 0, y: 4 },
    class: className = ""
  }: {
    text?: string,
    centered?: boolean,
    scrollDelay?: number,
    gap?: number,
    padding?: { x: number, y: number },
    class?: string
  } = $props();

  let container: HTMLElement;
  let grid: (0 | 1)[][] = $state([]);
  let bounds: DOMRect;
  let scrollOffset = 0;

  function render() {
    const width = Math.floor(bounds.width / 9);
    const height = 18;

    grid = Array.from({ length: height }, () => Array(width).fill(0));

    let chars = text.toUpperCase().split("");
    const totalWidth = chars.reduce((prev, curr) => prev + letters[curr][0].length + gap, 0) - gap;
    let offset = Math.floor(width / 2 - totalWidth / 2);

    for (let i = 0; i < chars.length; i++) {
      const letter = letters[chars[i]];
      for (let y = 0; y < letter.length; y++) {
        const row = letter[y];
        for (let x = 0; x < row.length; x++) {
          let yPos = y + padding.y;
          let xPos = x + offset - scrollOffset + padding.x;
          xPos = mod(xPos, width);
          grid[yPos][xPos] = row[x] === "#" ? 1 : 0;
        }
      }

      offset += letter[0].length + gap;
    }
  }

  onMount(() => {
    window.addEventListener("resize", () => {
      bounds = container.getBoundingClientRect();
      render();
    });

    bounds = container.getBoundingClientRect();
    render();

    setInterval(() => {
      scrollOffset++;
      render();
    }, scrollDelay);
  });

  function mod(n: number, m: number) {
    return ((n % m) + m) % m;
  }
</script>

<div bind:this={container} class="w-full flex justify-center items-center {className}">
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
</div>
