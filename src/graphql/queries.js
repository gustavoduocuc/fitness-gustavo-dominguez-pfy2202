import { gql } from '@apollo/client';

export const GET_WORKOUT_DETAIL = gql`
  query GetWorkoutDetail($slug: String!) {
    workoutDetail(slug: $slug) {
      id
      title
      category
      level
      durationMinutes
      caloriesBurned
      equipment
      exercises {
        name
        sets
        reps
        durationSeconds
        restSeconds
        muscleGroup
      }
    }
  }
`;
