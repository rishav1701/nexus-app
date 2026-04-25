import { useQuery, useMutation } from '@tanstack/react-query';
import { authAPI, volunteerAPI, ngoAPI, tasksAPI, matchingAPI, heatmapAPI, disasterAPI, foodAPI, eventsAPI } from '../services/api';

// Auth hooks
export const useLogin = () => {
  return useMutation({
    mutationFn: ({ email, password }) => authAPI.login(email, password),
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (data) => authAPI.register(data),
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: () => authAPI.getCurrentUser(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Volunteer hooks
export const useVolunteerProfile = (volunteerId) => {
  return useQuery({
    queryKey: ['volunteer', volunteerId],
    queryFn: () => volunteerAPI.getProfile(volunteerId),
    enabled: !!volunteerId,
  });
};

export const useVolunteerMatches = (volunteerId) => {
  return useQuery({
    queryKey: ['volunteerMatches', volunteerId],
    queryFn: () => volunteerAPI.getMatches(volunteerId),
    enabled: !!volunteerId,
  });
};

// NGO hooks
export const useNGOProfile = (ngoId) => {
  return useQuery({
    queryKey: ['ngo', ngoId],
    queryFn: () => ngoAPI.getProfile(ngoId),
    enabled: !!ngoId,
  });
};

export const useNGOTasks = (ngoId) => {
  return useQuery({
    queryKey: ['ngoTasks', ngoId],
    queryFn: () => ngoAPI.getTasks(ngoId),
    enabled: !!ngoId,
  });
};

// Heatmap hooks
export const useHeatmapData = (category, region) => {
  return useQuery({
    queryKey: ['heatmap', category, region],
    queryFn: () => heatmapAPI.getData(category, region),
  });
};

export const useHeatmapSummary = () => {
  return useQuery({
    queryKey: ['heatmapSummary'],
    queryFn: () => heatmapAPI.getSummary(),
  });
};

// Disaster hooks
export const useActiveDiasters = () => {
  return useQuery({
    queryKey: ['activeDiasters'],
    queryFn: () => disasterAPI.getActive(),
    refetchInterval: 10000, // Refresh every 10 seconds
  });
};

// Food hooks
export const useFoodDonations = (category, status) => {
  return useQuery({
    queryKey: ['foodDonations', category, status],
    queryFn: () => foodAPI.list(category, status),
  });
};

// Events hooks
export const useEvents = (eventStatus, eventType) => {
  return useQuery({
    queryKey: ['events', eventStatus, eventType],
    queryFn: () => eventsAPI.list(eventStatus, eventType),
  });
};
