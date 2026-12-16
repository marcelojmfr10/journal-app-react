import { TurnedInNot } from "@mui/icons-material";
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
} from "@mui/material";
import { useMemo } from "react";
import { useAppDispatch } from "../../hooks";
import { setActiveNote, type Note } from "../../store/journal";

export const SideBarItem = ({
  title = "",
  body,
  id,
  date,
  imageUrls = [],
}: Note) => {
  const dispatch = useAppDispatch();

  const onClickNote = () => {
    dispatch(setActiveNote({ title, body, id, date, imageUrls }));
  };

  const newTitle = useMemo(() => {
    return title.length > 17 ? title.substring(0, 17) + "..." : title;
  }, [title]);

  return (
    <ListItem disablePadding>
      <ListItemButton onClick={onClickNote}>
        <ListItemIcon>
          <TurnedInNot />
        </ListItemIcon>
        <Stack>
          <ListItemText primary={newTitle}></ListItemText>
          <ListItemText secondary={body}></ListItemText>
        </Stack>
      </ListItemButton>
    </ListItem>
  );
};
