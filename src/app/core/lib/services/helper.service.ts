import { Location } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { filter, map, timer } from 'rxjs';
import { formatTime, removePlatformSubstring } from '../utils';
import { FlashMessageService } from './flash-message';
declare let moment: any;

@Injectable({
  providedIn: 'root',
})
export class HelperService {
  flash = inject(FlashMessageService);

  constructor(private location: Location, private router: Router) {}

  copyUrlLink(content: string) {
    const inp = document.createElement('input');
    document.body.appendChild(inp);
    inp.value = content;
    inp.select();
    document.execCommand('copy', false);
    inp.remove();
    this.flash.success('', 'Link copied to clipboard');
  }

  openLink(url: string, blank = true) {
    if (blank) {
      window.open(url, '_blank')?.focus();
    } else {
      window.location.href = url;
    }
  }

  changeRoute(route: string[], preserve?: string) {
    const currentUrl = new URL(window.location.href);
    const currentPath = currentUrl.pathname;

    if (preserve && currentPath.includes(preserve)) {
      const preservedPath = currentPath.slice(
        0,
        currentPath.indexOf(preserve) + preserve.length
      );
      this.router.navigate([removePlatformSubstring(preservedPath), ...route]);
    } else {
      this.router.navigate(route);
    }
  }

  navigateTo(routes: string[], extras?: any) {
    this.router.navigate(routes, extras);
  }

  changeBackgroundColor(color: string) {
    document.documentElement.style.background = color;
    document.body.style.background = color;
  }

  openAbsoluteLink(relativeUrl: string, useBlank?: boolean) {
    const url = window.location.origin + '/' + relativeUrl;
    const newWindow = window.open(url, useBlank ? '_blank' : '_self');
    if (newWindow !== null) {
      newWindow.focus();
    }
  }

  getChainNumberBySymbol(symbol: string): number {
    switch (symbol) {
      case 'eth': {
        return 1; //ETH
      }
      case 'matic': {
        return 2; //POLYGON
      }
      case 'bnb': {
        return 3; //BINANCE
      }
      default:
        return 2;
    }
  }

  isImage(url: string): boolean {
    return /.*\.(jpg|jpeg|png|webp|avif|gif|svg).*/.test(url);
  }

  generateRandomString(): string {
    return Math.random().toString(36).slice(2, 12);
  }

  isVideo(url: string): boolean {
    return url.endsWith('.mp4');
  }

  getCorrectUrl(url: string) {
    if (url.includes('ipfs')) {
      const split = url.split('/');
      return `https://ipfs.io/ipfs/${split[split.length - 2]}/${
        split[split.length - 1]
      }`;
    }
    return url;
  }

  getWindowWidth(): number {
    return window.innerWidth;
  }

  goBack() {
    this.location.back();
  }

  validateProfileUrl(network: string, url: string) {
    switch (network) {
      case 'website':
        return this.validateWebsiteLink(url);
      case 'twitter':
        return this.validateTwitterLink(url);
      case 'telegram':
        return this.validateTelegramLink(url);
      case 'instagram':
        return this.validateInstagramLink(url);
      case 'facebook':
        return this.validateFacebookLink(url);
      case 'youtube':
        return this.validateYoutubeLink(url);
      case 'discord':
        return this.validateDiscordLink(url);
      case 'twitch':
        return this.validateTwitchLink(url);
      default:
        return this.validateWebsiteLink(url);
    }
  }

  validateWebsiteLink(url: string) {
    return url.match(
      /[(http(s)?)://(www.)?a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&//=]*)/
    );
  }
  validateTwitterLink(url: string) {
    return url.match(/http(?:s)?:\/\/(?:www\.)?twitter\.com\/([a-zA-Z0-9_]+)/);
  }
  validateTelegramLink(url: string) {
    return url.match(
      /(https?:\/\/)?(www[.])?(telegram|t)\.me\/([a-zA-Z0-9_-]*)\/?$/
    );
  }
  validateInstagramLink(url: string) {
    return url.match(
      /(?:(?:http|https):\/\/)?(?:www.)?(?:instagram.com|instagr.am|instagr.com)\/(\w+)/
    );
  }
  validateFacebookLink(url: string) {
    return url.match(
      /(?:https?:\/\/)?(?:www\.)?(mbasic.facebook|m\.facebook|facebook|fb)\.(com|me)\/(?:(?:\w\.)*#!\/)?(?:pages\/)?(?:[\w\-.]*\/)*([\w\-.]*)/
    );
  }
  validateYoutubeLink(url: string) {
    return url.match(
      /^((?:https?:)?\/\/)?((?:www|m)\.)?((?:youtube\.com|youtu.be))(\/(?:[\w-]+\?v=|embed\/|v\/)?)([\w-]+)(\S+)?$/
    );
  }
  validateDiscordLink(url: string) {
    return url.match(
      /(https?:\/\/)?(www\.)?(discord\.(gg|io|me|li|com)|discordapp\.com\/invite)\/.+[a-z]/
    );
  }
  validateTwitchLink(url: string) {
    return url.match(
      /^(?:https?:\/\/)?(?:www\.|go\.)?twitch\.tv\/([a-z0-9_]+)($|\?)/
    );
  }

  isMobile(): boolean {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
  }

  toggleElement(state: boolean, delay: number, element: HTMLElement) {
    if (state) {
      setTimeout(() => {
        element.style.display = 'flex';
      }, delay);
    } else {
      setTimeout(() => {
        element.style.display = 'none';
      }, delay);
    }
  }

  filterTokensBasedOnName(
    searchInput: string,
    balanceArray: Array<{
      name: string;
      symbol: string;
      currency: string;
    }>
  ) {
    const result: {
      name: string;
      symbol: string;
      currency: string;
    }[] = [];
    balanceArray.forEach((element) => {
      if (
        element.name.toLowerCase().includes(searchInput) ||
        element.symbol.toLowerCase().includes(searchInput) ||
        element.currency.toLowerCase().includes(searchInput)
      ) {
        result.push(element);
      }
    });
    return result;
  }

  filterTokensBasedOnChain(chainInput: string, balanceArray: Array<any>) {
    const result: any = [];
    balanceArray.forEach((element) => {
      if (element.blockchain.toLowerCase().includes(chainInput)) {
        result.push(element);
      }
    });
    return result;
  }

  filenameFormatter(name: string): string {
    return name.replace(/([^a-z0-9.]+)/gi, '-');
  }

  watchCountDown(countDownDate: string) {
    const currentTime = new Date();
    const targetDate = new Date(countDownDate);

    if (currentTime < targetDate) {
      // If the current time is before the countdown date, countdown to the countdown date
      const remainingTime = targetDate.getTime() - currentTime.getTime();
      return Math.floor(remainingTime / 1000); // Convert milliseconds to seconds
    } else {
      // If the countdown date has been reached, return 0
      return 0;
    }
  }

  getCountDownTime(timeUnit: string) {
    return timer(0, 1000).pipe(
      map(() =>
        this.watchCountDown(moment().utc().endOf(timeUnit).toISOString())
      ),
      filter((remainingSeconds) => remainingSeconds !== null),
      map((remainingSeconds) => {
        return formatTime(remainingSeconds);
      })
    );
  }

  getKeyByValue(object: object, value: string | number) {
    return Object.keys(object).find(
      (key) => (object as { [key: string]: any })[key] === value
    );
  }

  startVideo() {
    document.querySelectorAll('video').forEach((video) => {
      video.muted = true;
      video.play().catch((error) => console.log('Autoplay blocked:', error));
      video.muted = true;
    });
  }
}

export function isLocalhost(): boolean {
  return window.location.hostname === 'localhost';
}
