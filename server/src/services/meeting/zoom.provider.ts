import axios from 'axios';
import { config } from '../../config/environment';
import { MeetingOptions, MeetingProvider, MeetingResult } from './types';
import { ApiError } from '../../utils/ApiError';
import { logger } from '../../utils/logger';

export class ZoomProvider implements MeetingProvider {
  isConfigured(): boolean {
    return !!(config.ZOOM_CLIENT_ID && config.ZOOM_CLIENT_SECRET);
  }

  private async getAppAccessToken(): Promise<string> {
    // Zoom Server-to-Server OAuth (account-level)
    const credentials = Buffer.from(
      `${config.ZOOM_CLIENT_ID}:${config.ZOOM_CLIENT_SECRET}`
    ).toString('base64');

    const res = await axios.post(
      'https://zoom.us/oauth/token?grant_type=account_credentials&account_id=me',
      null,
      { headers: { Authorization: `Basic ${credentials}` } }
    );

    return res.data.access_token;
  }

  async createMeeting(options: MeetingOptions): Promise<MeetingResult> {
    if (!this.isConfigured()) {
      throw new ApiError(503, 'Zoom integration is not configured');
    }

    try {
      const token = await this.getAppAccessToken();

      const res = await axios.post(
        'https://api.zoom.us/v2/users/me/meetings',
        {
          topic: options.title,
          type: 2, // Scheduled
          start_time: options.startTime.toISOString(),
          duration: options.duration,
          agenda: options.agenda,
          settings: {
            host_video: true,
            participant_video: true,
            join_before_host: false,
            waiting_room: true,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return {
        provider: 'zoom',
        meetingUrl: res.data.join_url,
        meetingId: String(res.data.id),
        password: res.data.password,
        createdViaApi: true,
      };
    } catch (err: any) {
      logger.error('Zoom meeting creation failed:', err?.response?.data || err.message);
      // NEVER return fake success — throw so caller can fallback to manual
      throw new ApiError(502, 'Failed to create Zoom meeting. Please provide a manual meeting URL.');
    }
  }

  async deleteMeeting(meetingId: string): Promise<void> {
    if (!this.isConfigured()) return;
    try {
      const token = await this.getAppAccessToken();
      await axios.delete(`https://api.zoom.us/v2/meetings/${meetingId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      logger.error('Failed to delete Zoom meeting:', err);
    }
  }
}
