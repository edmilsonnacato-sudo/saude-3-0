import { createClient } from '@supabase/supabase-js';
import { Appointment } from './types';

// ==================================================================================
// CONFIGURAÇÃO DO BANCO DE DADOS (SUPABASE)
// ==================================================================================
// Para habilitar o salvamento na nuvem (multi-dispositivos):
// 1. Crie um projeto gratuito em https://supabase.com
// 2. Crie uma tabela chamada 'appointments' com uma coluna 'data' do tipo JSONB.
// 3. Cole a URL e a KEY do seu projeto abaixo.
// ==================================================================================

const SUPABASE_URL = 'https://hvzyugxtaiaolkfifemu.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2enl1Z3h0YWlhb2xrZmlmZW11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3MDIwMDAsImV4cCI6MjA4MDI3ODAwMH0.vg_o8h553RZRSLsxJQUvxPRoTodHNKYUXs_bV8jH_Fs';

// Verifica se as credenciais foram configuradas
export const isCloudEnabled = !!(SUPABASE_URL && SUPABASE_KEY);

let supabase: any = null;
if (isCloudEnabled) {
  supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
}

const LOCAL_STORAGE_KEY = 'saudeconecta_appointments';

export const db = {
  // Buscar todos os agendamentos
  async getAppointments(): Promise<Appointment[]> {
    if (isCloudEnabled && supabase) {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Mapeia o formato do banco para o formato da aplicação
        // Assumindo que salvamos o objeto inteiro na coluna 'data' ou colunas separadas
        // Para simplificar, vamos assumir que existe uma coluna jsonb chamada 'payload'
        // OU vamos mapear se salvarmos plano.

        // Estratégia Simples: Se salvarmos o JSON inteiro numa coluna 'payload'
        return data.map((row: any) => row.payload || row);
      } catch (err) {
        console.error('Erro ao buscar do Supabase:', err);
        return this.getLocal();
      }
    } else {
      return this.getLocal();
    }
  },

  // Criar novo agendamento
  async createAppointment(appointment: Appointment): Promise<void> {
    if (isCloudEnabled && supabase) {
      try {
        // Tabela deve ter coluna 'payload' do tipo jsonb
        const { error } = await supabase
          .from('appointments')
          .insert([{ payload: appointment, created_at: new Date() }]);

        // NOTE: In a production environment, sensitive data in 'payload' should be encrypted 
        // before sending to the database to ensure LGPD compliance.

        if (error) throw error;
      } catch (err) {
        console.error('Erro ao salvar no Supabase:', err);
        // Fallback para local se falhar nuvem
        this.saveLocal(appointment);
        alert("Atenção: Erro ao conectar com banco de dados. Salvo localmente.");
      }
    } else {
      this.saveLocal(appointment);
    }
  },

  // Métodos auxiliares LocalStorage
  getLocal(): Appointment[] {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch (e) {
      return [];
    }
  },

  saveLocal(appointment: Appointment) {
    const current = this.getLocal();
    const updated = [appointment, ...current];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  }
};