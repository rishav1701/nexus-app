import React from 'react';
import { useAuthStore } from '../stores/authStore';
import { VolunteerDashboard } from '../modules/volunteer/VolunteerDashboard';
import { NGODashboard } from '../modules/ngo/NGODashboard';
import { GovernmentDashboard } from '../modules/government/GovernmentDashboard';
import { DonorDashboard } from '../modules/donor/DonorDashboard';
import { CitizenDashboard } from '../modules/citizen/CitizenDashboard';
import { ResponderDashboard } from '../modules/responder/ResponderDashboard';

export const DashboardPage = () => {
  const { role } = useAuthStore();

  const dashboards = {
    volunteer: <VolunteerDashboard />,
    ngo: <NGODashboard />,
    government: <GovernmentDashboard />,
    donor: <DonorDashboard />,
    citizen: <CitizenDashboard />,
    responder: <ResponderDashboard />,
  };

  return dashboards[role] || <div>Role not recognized</div>;
};
