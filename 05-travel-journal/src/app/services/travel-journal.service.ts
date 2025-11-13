import { Injectable, computed, signal } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { Network } from '@capacitor/network';
import { Share } from '@capacitor/share';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { TravelEntry } from '../models/travel-entry.model';
import { Capacitor } from '@capacitor/core';

const STORAGE_FILE = 'travel_journal_entries.json';

@Injectable({ providedIn: 'root' })
export class TravelJournalService {
  // Draft state
  readonly note = signal('');
  readonly photoWebPath = signal<string | null>(null);
  readonly lat = signal<number | null>(null);
  readonly lng = signal<number | null>(null);

  // Entries state
  private _entries = signal<TravelEntry[]>([]);
  readonly entries = this._entries.asReadonly();

  // Network state
  readonly isOnline = signal(true);

  // Derived state
  readonly hasDraft = computed(
    () => !!this.note().trim() || !!this.photoWebPath()
  );

  readonly entriesCount = computed(() => this._entries().length);

  private networkListener?: { remove: () => Promise<void> };
  readonly locationError = signal<string | null>(null);

  // lifecycle hooks (called from page)
  async init() {
    await this.loadFromFilesystem();
    await this.initNetworkListener();
  }

  async destroy() {
    if (this.networkListener) {
      await this.networkListener.remove();
      this.networkListener = undefined;
    }
  }

  // Draft update
  setNote(value: string) {
    this.note.set(value);
  }

  // Camera
 async pickPhoto() {
  console.log('[Camera] pickPhoto clicked');

  try {
    const image = await Camera.getPhoto({
      quality: 70,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt, // On web: opens file picker
    });

    console.log('[Camera] got photo', image);

    if (image.webPath) {
      this.photoWebPath.set(image.webPath);
    } else {
      console.log('[Camera] No webPath returned');
      this.photoWebPath.set(null);
    }
  } catch (err) {
    console.log('[Camera] cancelled/failed', err);
    this.photoWebPath.set(null);
  }
}


  // Location
  async grabLocation() {
  this.locationError.set(null);
 
  try {
    if (Capacitor.getPlatform() !== 'web') {
      let perm = await Geolocation.checkPermissions();
 
      if (perm.location !== 'granted') {
        perm = await Geolocation.requestPermissions();
 
        if (perm.location !== 'granted') {
          this.locationError.set('Location permission denied.');
          return;
        }
      }
    }
 

    const pos = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000,
    });
 
    this.lat.set(pos.coords.latitude);
    this.lng.set(pos.coords.longitude);
  } catch (err) {
    console.log('Location error', err);
    this.locationError.set('Unable to fetch location. Please try again.');
  }
}

  // Save entry
  async saveEntry() {
    const note = this.note().trim();
    const photo = this.photoWebPath();
    const lat = this.lat();
    const lng = this.lng();

    if (!note && !photo) {
      return;
    }

    const newEntry: TravelEntry = {
      id: Date.now(),
      note,
      photoWebPath: photo,
      lat: lat ?? null,
      lng: lng ?? null,
      createdAt: new Date().toISOString(),
    };

    this._entries.update((list) => [newEntry, ...list]);
    await this.saveToFilesystem();
    this.resetDraft();
  }

  async deleteEntry(id: number) {
    this._entries.update((list) => list.filter((e) => e.id !== id));
    await this.saveToFilesystem();
  }

  // Share
  async shareEntry(entry: TravelEntry) {
    try {
      const lines = [
        `Travel note (${new Date(entry.createdAt).toLocaleString()}):`,
        entry.note || '(no note)',
      ];

      if (entry.lat && entry.lng) {
        lines.push(
          `Location: https://maps.google.com/?q=${entry.lat},${entry.lng}`
        );
      }

      await Share.share({
        title: 'My Travel Note',
        text: lines.join('\n'),
      });
    } catch (err) {
      console.log('Share cancelled/failed', err);
    }
  }

  // Helpers

  private resetDraft() {
    this.note.set('');
    this.photoWebPath.set(null);
    this.lat.set(null);
    this.lng.set(null);
  }

  private async initNetworkListener() {
    const status = await Network.getStatus();
    this.isOnline.set(status.connected);

    this.networkListener = await Network.addListener(
      'networkStatusChange',
      (status) => {
        this.isOnline.set(status.connected);
      }
    );
  }

  private async saveToFilesystem() {
    try {
      const data = JSON.stringify(this._entries());
      await Filesystem.writeFile({
        path: STORAGE_FILE,
        data,
        directory: Directory.Data,
        encoding: Encoding.UTF8,
      });
    } catch (err) {
      console.log('Error writing journal file', err);
    }
  }

  private async loadFromFilesystem() {
    try {
      const result = await Filesystem.readFile({
        path: STORAGE_FILE,
        directory: Directory.Data,
        encoding: Encoding.UTF8, // keep this
      });

      const text =
        typeof result.data === 'string'
          ? result.data
          : await (result.data as Blob).text();

      if (text) {
        const parsed = JSON.parse(text) as TravelEntry[];
        this._entries.set(parsed);
      } else {
        this._entries.set([]);
      }
    } catch (err) {
      // First run or file missing -> start empty
      this._entries.set([]);
    }
  }
}
