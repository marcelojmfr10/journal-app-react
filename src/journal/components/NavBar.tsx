import { LogoutOutlined, MenuOutlined } from "@mui/icons-material";
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import { useAppDispatch } from "../../hooks";
import { startLogout } from "../../store/auth";

interface Props {
  drawerWidth?: number;
}

export const NavBar = ({ drawerWidth = 240 }: Props) => {
  const dispatch = useAppDispatch();

  const onLogout = () => {
    dispatch(startLogout());
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: {
          sm: `calc(100% - ${drawerWidth}px)`,
        },
        ml: { sm: `${drawerWidth}px` },
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuOutlined />
        </IconButton>

        <Typography
          variant="h6"
          // noWrap
          component="span"
          sx={{ flexGrow: 1 }}
        >
          JournalApp
        </Typography>

        <IconButton onClick={onLogout} aria-label="" color="error">
          <LogoutOutlined />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};
