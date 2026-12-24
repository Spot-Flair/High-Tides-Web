import Box, { type BoxProps } from "@mui/material/Box";

/** 1090px content column with phone and tablet gutters. */
export default function PageContainer({ sx, ...props }: BoxProps) {
  return (
    <Box
      {...props}
      sx={[
        { width: { xs: "calc(100% - 37px)", sm: "calc(100% - 80px)", md: "calc(100% - 10px)" }, maxWidth: 1090, mx: "auto" },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
}
