export function getTeamImage(team) {
  try {
    
    const fileName = team.charAt(0).toUpperCase() + team.slice(1).toLowerCase();
    return require(`../img/${fileName}.png`);
  } catch (err) {
    return null; 
  }
}
