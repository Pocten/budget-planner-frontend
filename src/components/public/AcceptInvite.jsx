import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Container, Typography, CircularProgress, Button } from "@mui/material";
import axios from "axios";
import { BASE_URL } from "../../const/const";
import { getToken } from "../../services/authServices";

export default function AcceptInvite() {
  const { dashboardId, link } = useParams();
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/v1/dashboards/${dashboardId}/invite-links/use/${link}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      })
      .then(() => navigate(`/dashboard/${dashboardId}`, { replace: true }))
      .catch(() => setFailed(true));
  }, [dashboardId, link, navigate]);

  return (
    <Container style={{ marginTop: "150px", textAlign: "center" }}>
      {failed ? (
        <>
          <Typography component="div" variant="h6">
            This invite link no longer works.
          </Typography>
          <Button onClick={() => navigate("/dashboards")}>My Dashboards</Button>
        </>
      ) : (
        <CircularProgress />
      )}
    </Container>
  );
}
