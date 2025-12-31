import React, { useState } from "react";
import { Project } from "./project";


import { Grid, Button } from "@mui/material";
import Activity from "./activity";
import Navbaruser from "../../NavbarUser/navbaruser";
import Department from "./department";
import PtoD from "./ptod";
import PtoU from "./ptou";
import AtoU from "./atou";

export function Admin() {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const buttons = [
    { label: "Project", component: <Project /> },
    { label: "Activity", component: <Activity /> },
    // { label: "Departments", component: <Department /> },
    // { label: "Assign project to dept", component: <PtoD/> },
    { label: "Assign project to user", component: <PtoU /> },
    { label: "Assign team to user", component: <AtoU /> },
  ];

  return (
    <div>
         <Navbaruser />
      <Grid container spacing={2} sx={{ p: 4 }}>
        {buttons.map((btn, index) => (
          <Grid item xs={6} key={index}>
            <Button
              variant="contained"
              fullWidth
              sx={{ height: "80px", fontSize: "18px" }}
              onClick={() => setSelectedComponent(btn.component)}
            >
              {btn.label}
            </Button>
          </Grid>
        ))}
      </Grid>

      {/* Render selected component here */}
      <div style={{ padding: "20px" }}>
        {selectedComponent}
      </div>
    </div>
  );
}
