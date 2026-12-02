import { createClient } from '@supabase/supabase-js';
import { SiteData } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ksnwbcijvnsgnguagjde.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtzbndiY2lqdm5zZ25ndWFnamRlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUyNDk4MTAsImV4cCI6MjExMDgyNTgxMH0.UDq3D50cm3lg1eqGWga3-6WyUoLfynrHXvW6a_lCszU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  occasion: string;
  target_date?: string;
  message?: string;
}

export interface OrderPayload {
  site_slug?: string;
  customer_name: string;
  customer_phone: string;
  requested_domain?: string;
  package_type?: string;
  amount_npr?: number;
  notes?: string;
}

/**
 * Local Storage sync helpers for cross-tab instant state persistence
 */
export function saveSiteToLocal(site: SiteData) {
  try {
    localStorage.setItem(`customsites_site_${site.slug}`, JSON.stringify(site));
    localStorage.setItem('customsites_current_site', JSON.stringify(site));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
}

export function getSiteFromLocal(slug: string): SiteData | null {
  try {
    const clean = slug.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^\/site\//, '');
    const data = localStorage.getItem(`customsites_site_${clean}`);
    if (data) return JSON.parse(data);
    const curr = localStorage.getItem('customsites_current_site');
    if (curr) {
      const parsed = JSON.parse(curr);
      if (parsed.slug === clean) return parsed;
    }
  } catch (e) {
    console.warn('LocalStorage read error:', e);
  }
  return null;
}

/**
 * Saves or updates a site in the Supabase 'sites' table and local storage.
 */
export async function saveSiteToSupabase(site: SiteData, status?: 'published' | 'pending_review' | 'draft') {
  // Always sync to local storage immediately so another tab on the same browser opens it right away
  saveSiteToLocal(site);

  try {
    const siteStatus = status || site.status || 'published';
    const payload = {
      slug: site.slug,
      custom_domain: site.customDomain || null,
      occasion: site.occasion,
      theme_id: site.themeId,
      theme_config: site.themeConfig,
      recipient_name: site.recipientName,
      sender_name: site.senderName,
      headline: site.headline,
      subheadline: site.subheadline,
      event_date: site.eventDate || null,
      main_letter: site.mainLetter,
      letter_heading: site.letterHeading,
      secret_message: site.secretMessage,
      flying_hearts_active: site.flyingHeartsActive,
      flying_balloons_active: site.flyingBalloonsActive,
      enable_scratch_card: site.enableScratchCard,
      enable_envelope_reveal: site.enableEnvelopeReveal,
      enable_count_down: site.enableCountDown,
      photos: site.photos,
      timeline: site.timeline,
      music_type: site.musicType,
      music_url: site.musicUrl,
      music_title: site.musicTitle,
      music_artist: site.musicArtist,
      auto_play_audio: site.autoPlayAudio,
      creator_phone: site.creatorPhone,
      status: siteStatus,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('sites')
      .upsert(payload, { onConflict: 'slug' })
      .select()
      .single();

    if (error) {
      console.error('Error saving site to Supabase:', error);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    console.error('Supabase exception:', err);
    return { success: false, error: err.message || 'Unknown error' };
  }
}

/**
 * Fetches a site by slug or custom domain from Supabase first, falling back to localStorage.
 */
export async function fetchSiteFromSupabase(slugOrDomain: string): Promise<SiteData | null> {
  const clean = slugOrDomain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^\/site\//, '');

  try {
    const { data, error } = await supabase
      .from('sites')
      .select('*')
      .or(`slug.eq.${clean},custom_domain.eq.${clean}`)
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      const siteData: SiteData = {
        id: data.id,
        slug: data.slug,
        customDomain: data.custom_domain,
        occasion: data.occasion,
        themeId: data.theme_id,
        themeConfig: data.theme_config,
        recipientName: data.recipient_name,
        senderName: data.sender_name,
        headline: data.headline,
        subheadline: data.subheadline,
        eventDate: data.event_date,
        mainLetter: data.main_letter,
        letterHeading: data.letter_heading,
        secretMessage: data.secret_message,
        flyingHeartsActive: data.flying_hearts_active,
        flyingBalloonsActive: data.flying_balloons_active,
        enableScratchCard: data.enable_scratch_card,
        enableEnvelopeReveal: data.enable_envelope_reveal,
        enableCountDown: data.enable_count_down,
        photos: data.photos || [],
        timeline: data.timeline || [],
        musicType: data.music_type || 'preset',
        musicUrl: data.music_url || '',
        musicTitle: data.music_title || '',
        musicArtist: data.music_artist || '',
        autoPlayAudio: data.auto_play_audio ?? false,
        creatorPhone: data.creator_phone || '+9779866266021',
        status: (data.status as any) || 'published',
        createdAt: data.created_at
      };

      // Cache latest cloud copy in localStorage
      saveSiteToLocal(siteData);
      return siteData;
    }
  } catch (err) {
    console.error('Error fetching site from Supabase:', err);
  }

  // Fallback to localStorage if not found in Supabase or offline
  return getSiteFromLocal(clean);
}

/**
 * Submits an inquiry to the Supabase 'inquiries' table.
 */
export async function submitInquiryToSupabase(inquiry: InquiryPayload) {
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .insert({
        name: inquiry.name,
        phone: inquiry.phone,
        email: inquiry.email || null,
        occasion: inquiry.occasion,
        target_date: inquiry.target_date || null,
        message: inquiry.message || null,
        status: 'new'
      });

    if (error) {
      console.error('Error saving inquiry:', error);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    return { success: false, error: err.message || 'Unknown error' };
  }
}

/**
 * Submits an order / custom domain request to the Supabase 'orders' table.
 */
export async function submitOrderToSupabase(order: OrderPayload) {
  try {
    const { data, error } = await supabase
      .from('orders')
      .insert({
        site_slug: order.site_slug || null,
        customer_name: order.customer_name,
        customer_phone: order.customer_phone,
        requested_domain: order.requested_domain || null,
        package_type: order.package_type || 'standard',
        amount_npr: order.amount_npr || null,
        notes: order.notes || null,
        status: 'pending'
      });

    if (error) {
      console.error('Error saving order:', error);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    return { success: false, error: err.message || 'Unknown error' };
  }
}
