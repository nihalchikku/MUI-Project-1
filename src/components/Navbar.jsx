import { AppBar, Badge, Box, InputBase, MenuItem, styled, Toolbar, Typography } from '@mui/material'
import React, { useState } from 'react'
import PetsIcon from '@mui/icons-material/Pets';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';




const StyledToolbar = styled(Toolbar)({
    display:"flex",
    justifyContent:"space-between"
})

const Search = styled("div")(({ theme }) => ({
  backgroundColor:"white",
  padding:"0 10px",
  borderRadius: theme.shape.borderRadius,
  width:"40%"
}));
const Icons = styled(Box)(({ theme }) => ({ display: "none",alignItems:"center", gap: "20px",
  [theme.breakpoints.up("sm")]:{
    display:"flex"
  }
 }));

const UserBox = styled(Box)(({theme}) => ({
  display:"flex",
  alignItems:"center",
  gap:'10px',
  [theme.breakpoints.up("sm")]:{
    display:"none"
  }
}));

const Navbar = () => {
  const [open,setOpen] = useState(false);
  return (
    <AppBar position="sticky">
        <StyledToolbar>
        <Typography variant='h6' sx={{display:{xs:"none",sm:"block"}}}>LAMA DEV</Typography>
        <PetsIcon sx={{display:{xs:"block",sm:"none"}}}/>
        <Search><InputBase placeholder='search...'/></Search>
        <Icons>
          <Badge badgeContent={4} color="error">
            <MailIcon />
          </Badge>
          <Badge badgeContent={2} color="error">
            <NotificationsIcon />
          </Badge>
          <Avatar sx={{width:30, height:30}} src="https://img.freepik.com/premium-vector/man-character_665280-46970.jpg"
          onClick={(e)=>setOpen(true)} />
        </Icons>
        <UserBox onClick={(e)=>setOpen(true)}>
          <Avatar sx={{width:30, height:30}} src="https://img.freepik.com/premium-vector/man-character_665280-46970.jpg" />
          <Typography variant='span'>John</Typography>
        </UserBox>
        <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        open={open}
        onClose={(e)=>setOpen(false)}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem >Profile</MenuItem>
        <MenuItem >My account</MenuItem>
        <MenuItem >Logout</MenuItem>
      </Menu>
        </StyledToolbar>
    </AppBar>
  )
}

export default Navbar