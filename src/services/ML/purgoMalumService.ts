import 'isomorphic-fetch';
import { IMLService } from '@interfaces/IMLService';

/**
 * PurgoMalumService is a class that provides methods to check for profanity in text using the PurgoMalum API.
 * It also provides a method to fetch hashtags from text.
 */
export class PurgoMalumService implements IMLService {
    // The public endpoint needs no key. Nothing secret may be read from
    // import.meta.env here: every VITE_ value ends up in the public bundle.
    private readonly API_URL = 'https://www.purgomalum.com/service/containsprofanity';

    async checkProfanity(text: string): Promise<{ result: boolean; error?: string }> {
        const params = new URLSearchParams({ text });
        const url = `${this.API_URL}?${params.toString()}`;
        try {
            const response = await fetch(url, { method: 'GET' });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.text(); // PurgoMalum returns "true" or "false" as text
            return { result: data.trim() === 'true' };
        } catch (error: any) {
            console.error('Error fetching data from profanity');
            return { result: false, error: error.message };
        }
    }

    async getHashTags(text: string): Promise<string> {
        // Implementation for fetching hashtags if needed or return a mock value
        return '#Tag1';
    }
}
