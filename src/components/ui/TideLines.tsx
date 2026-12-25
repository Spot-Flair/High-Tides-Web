import Box from "@mui/material/Box";

// Each band is one wave shape repeated downwards, so the lines read like a tide chart.
const bands = [
  { d: "M-60 150 C 160 60, 330 260, 560 170 S 960 40, 1180 150 S 1420 230, 1500 180", count: 9, gap: 17, color: "primary.main" },
  { d: "M-60 560 C 190 470, 380 690, 640 590 S 1040 420, 1260 560 S 1440 640, 1500 610", count: 11, gap: 19, color: "secondary.main" },
];

/** Decorative wave lines on a sand background. Sharp at every size, unlike a stretched photo. */
export default function TideLines() {
  return (
    <Box aria-hidden sx={{ position: "absolute", inset: 0, overflow: "hidden", bgcolor: "sand.main" }}>
      <Box component="svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" sx={{ display: "block", width: 1, height: 1 }}>
        {bands.map((band) => (
          <Box component="g" key={band.d} sx={{ color: band.color }}>
            {Array.from({ length: band.count }, (_, i) => (
              <path key={i} d={band.d} transform={`translate(0 ${i * band.gap})`} stroke="currentColor" strokeOpacity={0.4 - (i * 0.3) / band.count} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
