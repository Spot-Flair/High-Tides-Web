"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import BookRoomButton from "@/components/ui/BookRoomButton";
import Icon from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import Wordmark from "@/components/ui/Wordmark";
import { navigation, site, type NavItem } from "@/data/site";

const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

const isActive = (item: NavItem, pathname: string) =>
  item.match.some((path) => (path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`)));

/** Scrolls away with the page, then slides back in and stays pinned. */
function useStickyHeader() {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const update = () => setStuck((current) => (window.scrollY > 200 ? true : window.scrollY <= 0 ? false : current));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return stuck;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const stuck = useStickyHeader();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);

  return (
    <Box
      component="header"
      sx={{
        position: stuck ? "fixed" : "absolute", top: 0, zIndex: 30, height: { xs: 64, md: 69 },
        insetInline: 0, mx: "auto", width: 1, maxWidth: { md: 1090 }, borderRadius: { md: "0 0 4px 4px" },
        bgcolor: "rgba(255,255,255,.78)", backdropFilter: "blur(20px)", boxShadow: "0 5px 30px rgba(4,42,81,.05)",
        "@keyframes header-in": { from: { transform: "translateY(-100%)" } },
        animation: stuck ? "header-in .5s cubic-bezier(.2,.8,.2,1)" : undefined,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", height: 1, pl: { xs: "18px", sm: "40px", md: "35px" }, pr: { xs: "18px", sm: "40px", md: "24px" } }}>
        <Box component={Link} href="/" sx={{ width: { xs: 122, md: 137 }, flexShrink: 0 }}>
          <Wordmark title={`${site.name} home`} />
        </Box>
        <Box component="nav" aria-label="Main" sx={{ display: { xs: "none", md: "block" }, ml: "81px", height: 1 }}>
          <Box component="ul" sx={{ display: "flex", height: 1, gap: "31px" }}>
            {navigation.map((item) => <DesktopItem key={item.label} item={item} active={isActive(item, pathname)} />)}
          </Box>
        </Box>
        <BookRoomButton sx={{ display: { xs: "none", md: "inline-flex" }, ml: "auto", width: 146, height: 40, borderRadius: 20, bgcolor: "primary.main", color: "#fff", typography: "button", transition: "background-color .3s, box-shadow .3s", "&:hover": { bgcolor: "secondary.main", boxShadow: "0 8px 20px rgba(241,100,70,.35)" } }}>
          Book a room
        </BookRoomButton>
        <ButtonBase
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => { setMenuLoaded(true); setMenuOpen(true); }}
          sx={{ display: { md: "none" }, ml: "auto", width: 78, height: 36, borderRadius: 18, gap: "10px", bgcolor: "primary.main", color: "#fff", typography: "button", fontSize: 12 }}
        >
          Menu
          <svg width="18" height="7" viewBox="0 0 18 7" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M5 1h13M0 6h15" /></svg>
        </ButtonBase>
      </Box>
      {menuLoaded && <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />}
    </Box>
  );
}

function DesktopItem({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const color = active ? "primary.main" : "#6079a3";
  return (
    <Box
      component="li"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget as Node) && setOpen(false)}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      sx={{
        position: "relative", height: 1,
        "&::before": { content: '""', position: "absolute", top: 0, insetInline: 0, height: 4, bgcolor: "secondary.main", transform: active ? "none" : "scaleX(0)", transition: "transform .3s" },
        "&:hover::before": { transform: "none" },
      }}
    >
      <Box component={Link} href={item.href} aria-current={active ? "page" : undefined} aria-expanded={item.children ? open : undefined} sx={{ display: "flex", alignItems: "center", gap: "6px", height: 1, px: "10px", typography: "button", whiteSpace: "nowrap", color, transition: "color .3s", "&:hover": { color: "primary.main" } }}>
        {item.label}
        {item.children && <Box component="span" sx={{ transition: "transform .3s", transform: open ? "rotate(180deg)" : "none" }}><Icon name="chevronDown" size={12} strokeWidth={2.5} /></Box>}
      </Box>
      {item.children && (
        <Box component="ul" sx={{ position: "absolute", top: 69, left: 0, width: 232, py: "15px", bgcolor: "#fff", borderRadius: "0 0 4px 4px", boxShadow: "0 15px 40px rgba(4,42,81,.1)", opacity: open ? 1 : 0, visibility: open ? "visible" : "hidden", transform: open ? "none" : "translateY(8px)", transition: "opacity .25s, transform .25s, visibility .25s" }}>
          {item.children.map((child) => (
            <li key={child.label}>
              <Box component={Link} href={child.href} onClick={() => setOpen(false)} sx={{ display: "flex", alignItems: "center", height: 29, px: "20px", typography: "button", fontSize: 12, color: "#8d9db5", transition: "color .2s", "&:hover": { color: "primary.main" } }}>{child.label}</Box>
            </li>
          ))}
        </Box>
      )}
    </Box>
  );
}
