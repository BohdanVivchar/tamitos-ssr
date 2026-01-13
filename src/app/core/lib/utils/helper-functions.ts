export function getYtVideoIdFromEmbed(url: string) {
  const arr = url.split('/');
  // console.log(arr);
  if (arr[2] === 'www.youtube.com') {
    return getYtVideoIdFromUrl(url);
  } else {
    return arr[arr.length - 1]?.split('?')[0];
  }
}

export function parseUTCDateToHoursMinutesSeconds(dateTimeString: string) {
  const specificDateTime = new Date(dateTimeString);

  const hours = specificDateTime.getUTCHours();
  const minutes = specificDateTime.getUTCMinutes();
  const seconds = specificDateTime.getUTCSeconds();

  return {
    hours,
    minutes,
    seconds,
  };
}

export function unixToIso(unixTimestamp: number) {
  const date = new Date(unixTimestamp * 1000); // Convert to milliseconds by multiplying by 1000
  return date.toISOString();
}

export function removePlatformSubstring(input: string): string {
  return input.replace('/platform', '');
}

export function formatTime(timeInSeconds: number, showDays = true): string {
  const days = Math.floor(timeInSeconds / 86400);
  const hours = Math.floor((timeInSeconds % 86400) / 3600);
  const minutes = Math.floor((timeInSeconds % 3600) / 60);
  const seconds = Math.floor(timeInSeconds % 60);

  const formattedDays = String(days).padStart(2, '0') + 'D';
  const formattedHours = String(hours).padStart(2, '0') + 'H';
  const formattedMinutes = String(minutes).padStart(2, '0') + 'M';
  const formattedSeconds = String(seconds).padStart(2, '0') + 'S';

  return `${showDays ? formattedDays : ''} ${
    showDays ? ':' : ''
  } ${formattedHours} : ${formattedMinutes} : ${formattedSeconds}`;
}

export function getDaysHoursMinutes(timeInSeconds: number) {
  const days = Math.floor(timeInSeconds / 86400);
  const hours = Math.floor((timeInSeconds % 86400) / 3600);
  const minutes = Math.floor((timeInSeconds % 3600) / 60);
  const seconds = Math.floor(timeInSeconds % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
  };
}

export function getYtVideoIdFromUrl(url: string) {
  const regExp =
    /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length == 11) {
    return match[2];
  } else {
    console.error('Couldnt resolve Youtube video ID from provided URL.');
    return 'unresolved';
  }
}

export function isYtVideo(url: string): boolean {
  let bool = false;
  if (url && url.includes('youtube')) {
    bool = true;
  }
  return bool;
}

export function getRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min)) + min;
}

export function shuffleArray(array: any[]): any[] {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
}

export function flattenArrays(arr: any[]) {
  return arr.reduce((acc, curr) => acc.concat(curr), []);
}

export function getDaysFrom(date: string) {
  const currentDate = new Date();
  const startDate = new Date(date);
  const timeDiff = Math.abs(currentDate.getTime() - startDate.getTime());
  const daysPassed = Math.ceil(timeDiff / (1000 * 3600 * 24));
  return `${daysPassed} days`;
}
