<script lang="ts">
	interface Prop {
		image: string;
	}

	let { image }: Prop = $props();
</script>

<div class="relative h-[80vh] border">
	<div class="relative z-50">
		<div class="mt-50 ml-40 w-121">
			<div class="flex gap-2 justify-center items-center">
				<img
					class="w-8"
					src="https://images.icon-icons.com/2699/PNG/512/netflix_logo_icon_170919.png"
					alt=""
				/>
				<h2 class="kanit-regular text-2xl text-gray-300">ซีรี่ส์</h2>
			</div>
			<h2 class="chonburi-regular text-6xl text-white">สเตรนเจอร์ ธิงส์</h2>
			<h3 class="kanit-regular text-center text-xl text-white">STRANGER THINGS</h3>
			<p class="kanit-light text-[2.4vh] text-gray-300">
				ความรักผลิบาน ห้างสรรพสินค้าเปิดใหม่ ฝูงหนูที่วิ่งเข้าหาอันตราย นี่คือบรรยากาศของหน้าร้อนปี 1985 ที่ฮอว์กินส์...
				หน้าร้อนที่อาจเปลี่ยนทุกอย่างไปตลอดกาล
			</p>
			<div class="mt-2 flex gap-4">
				<div
					class="kanit-regular flex items-center justify-center gap-3 rounded bg-white px-6 py-2"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="30"
						height="30"
						viewBox="0 0 24 24"
						fill="none"
						transform="rotate(0 0 0)"
					>
						<path
							d="M4.55005 4.9873C4.55005 3.04544 6.67846 1.85499 8.33325 2.87109L19.7551 9.88476C21.3338 10.8541 21.3338 13.1478 19.7551 14.1172L8.33325 21.1309C6.67846 22.147 4.55005 20.9565 4.55005 19.0146V4.9873Z"
							fill="#000000"
						/>
					</svg>
					<p class="text-3xl">เล่น</p>
				</div>
				<div class="kanit-regular rounded bg-white/40 px-6 py-2 text-white">
					<p class="text-3xl">ข้อมูลเพิ่มเติม</p>
				</div>
			</div>
		</div>
	</div>
	<div class="absolute inset-0 z-10 bg-linear-to-r from-black/50 to-transparent"></div>
	<div
		class="absolute bottom-0 z-10 h-100 w-full bg-linear-to-t from-black/90 to-transparent"
	></div>
	<enhanced:img
		class="absolute inset-0 z-0 h-full w-full object-cover select-none"
		src={image}
		alt="Banner"
	/>1
</div>
