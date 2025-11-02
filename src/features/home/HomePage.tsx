import { Container, CssBaseline, Box, Card, Paper } from "@mui/material";
import Typography from "@mui/material/Typography";

export default function HomePage() {
  return (
    <Container component="main" maxWidth="xl">
      <CssBaseline />
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Card>
          <img src="/images/qblogo.png" height="300px" width="300px" />
        </Card>
        <Typography variant="h6">Ordinary Geeks React Site</Typography>

        <Paper elevation={3} sx={{ marginTop: 10, padding: 5, textAlign: "center" }}>
          <Typography variant="body1">
            {/*Quiz Bowl from Ordinary Geeks is a React, SignalR, Asp.Net Core
            project that uses Identity JWT tokens, React Redux Toolkit, and SQL
            server. The signalR websockets and a react front end help simulate a
            simple quiz game. It is in early stages but is approcahing demo
            status.*/}
            This is an introductory portfolio site for Nathaniel S.  This page features a video game demo from an Amazon Hackathon 
              well as a health and wellness app from a Microsoft Hackathon.  I will build a pipeline to deploy to AWS and update the website
              when I push to Git.  If I have time I will fix the Quiz Bowl App as well.
            
          </Typography>
        {/*  <Typography variant="h4">How to traverse the website</Typography>
          <Typography variant="body1">
            <NavLink to="/Register">Register for Quiz Bowl</NavLink>. Then you
            will be taken to the <NavLink to="/Login">Sign in</NavLink> screen.
            Sign in with the name you registered with. In the lobby, you have to
            get your player handle (username) that you signed up with. You then
            have an option to create a game yourself or to join someone else's
            game, (if there are any extra games that have not been started).
          </Typography>
          <Typography variant="body1">
            In the game, you and opponents, (who can also be you if you open up
            two browsers), can answer questions to score points. A buzz in will
            block your opponent from buzzing in. Any player can skip to the next
            question.
          </Typography>
          <Typography variant="body1">
            There is an Angular Asp.Net Core Bootstrap app located at{" "}
            <a href="https://www.alectosinterdimensionalblog.com">
              Alectos Interdimensional Blog
            </a>
          </Typography>
          */}
        </Paper>
      </Box>
    </Container>
  );
}
