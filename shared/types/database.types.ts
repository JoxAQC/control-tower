
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "cargas": {
                  Row: {
                    "advertencias": NonNullable<Json>,"archivo_path": string,"creado_en": string,"errores": NonNullable<Json>,"estado": Database["public"]['Enums']["estado_carga"],"fecha_corte": string,"id": string,"metadatos": NonNullable<Json>,"nombre_archivo": string,"plantilla": Database["public"]['Enums']["plantilla"],"publicado_en": string | null,"subido_por": string
                  }
                  Insert: {
                    "advertencias"?: NonNullable<Json>,"archivo_path": string,"creado_en"?: string,"errores"?: NonNullable<Json>,"estado"?: Database["public"]['Enums']["estado_carga"],"fecha_corte": string,"id"?: string,"metadatos"?: NonNullable<Json>,"nombre_archivo": string,"plantilla": Database["public"]['Enums']["plantilla"],"publicado_en"?: string | null,"subido_por": string
                  }
                  Update: {
                    "advertencias"?: NonNullable<Json>,"archivo_path"?: string,"creado_en"?: string,"errores"?: NonNullable<Json>,"estado"?: Database["public"]['Enums']["estado_carga"],"fecha_corte"?: string,"id"?: string,"metadatos"?: NonNullable<Json>,"nombre_archivo"?: string,"plantilla"?: Database["public"]['Enums']["plantilla"],"publicado_en"?: string | null,"subido_por"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "cargas_subido_por_fkey"
      columns: ["subido_por"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"cotizaciones": {
                  Row: {
                    "area": string | null,"carga_id": string,"codigo_ppto": string | null,"descripcion": string | null,"especialidad": string | null,"estado": string | null,"fecha_entrega": string | null,"fecha_invitacion": string | null,"id": number,"numero_cotizacion": string | null,"probabilidad_cual": string | null,"probabilidad_num": number | null,"proveedor": string | null,"responsable": string | null,"resultado": string | null,"solped": string | null
                  }
                  Insert: {
                    "area"?: string | null,"carga_id": string,"codigo_ppto"?: string | null,"descripcion"?: string | null,"especialidad"?: string | null,"estado"?: string | null,"fecha_entrega"?: string | null,"fecha_invitacion"?: string | null,"id"?: never,"numero_cotizacion"?: string | null,"probabilidad_cual"?: string | null,"probabilidad_num"?: number | null,"proveedor"?: string | null,"responsable"?: string | null,"resultado"?: string | null,"solped"?: string | null
                  }
                  Update: {
                    "area"?: string | null,"carga_id"?: string,"codigo_ppto"?: string | null,"descripcion"?: string | null,"especialidad"?: string | null,"estado"?: string | null,"fecha_entrega"?: string | null,"fecha_invitacion"?: string | null,"id"?: never,"numero_cotizacion"?: string | null,"probabilidad_cual"?: string | null,"probabilidad_num"?: number | null,"proveedor"?: string | null,"responsable"?: string | null,"resultado"?: string | null,"solped"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "cotizaciones_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "cotizaciones_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas_vigentes"
      referencedColumns: ["id"]
    }
                  ]
                },"hes": {
                  Row: {
                    "comentarios": string | null,"correlativo": string | null,"estatus": string | null,"fecha_liberacion": string | null,"generador": string | null,"id": number,"monto_usd": number | null,"numero_hes": string | null,"os_ejecucion_id": number,"revisor_1": string | null,"revisor_2": string | null
                  }
                  Insert: {
                    "comentarios"?: string | null,"correlativo"?: string | null,"estatus"?: string | null,"fecha_liberacion"?: string | null,"generador"?: string | null,"id"?: never,"monto_usd"?: number | null,"numero_hes"?: string | null,"os_ejecucion_id": number,"revisor_1"?: string | null,"revisor_2"?: string | null
                  }
                  Update: {
                    "comentarios"?: string | null,"correlativo"?: string | null,"estatus"?: string | null,"fecha_liberacion"?: string | null,"generador"?: string | null,"id"?: never,"monto_usd"?: number | null,"numero_hes"?: string | null,"os_ejecucion_id"?: number,"revisor_1"?: string | null,"revisor_2"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "hes_os_ejecucion_id_fkey"
      columns: ["os_ejecucion_id"]
isOneToOne: false
      referencedRelation: "os_ejecucion"
      referencedColumns: ["id"]
    }
                  ]
                },"ordenes_servicio": {
                  Row: {
                    "carga_id": string,"correlativo": number | null,"costo_usd": number | null,"descripcion": string | null,"estatus": string | null,"fecha_adjudicacion": string | null,"id": number,"numero_os": string,"proveedor": string | null,"roi": number | null,"ros": number | null,"utilidad_usd": number | null,"venta_usd": number | null
                  }
                  Insert: {
                    "carga_id": string,"correlativo"?: number | null,"costo_usd"?: number | null,"descripcion"?: string | null,"estatus"?: string | null,"fecha_adjudicacion"?: string | null,"id"?: never,"numero_os": string,"proveedor"?: string | null,"roi"?: number | null,"ros"?: number | null,"utilidad_usd"?: number | null,"venta_usd"?: number | null
                  }
                  Update: {
                    "carga_id"?: string,"correlativo"?: number | null,"costo_usd"?: number | null,"descripcion"?: string | null,"estatus"?: string | null,"fecha_adjudicacion"?: string | null,"id"?: never,"numero_os"?: string,"proveedor"?: string | null,"roi"?: number | null,"ros"?: number | null,"utilidad_usd"?: number | null,"venta_usd"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "ordenes_servicio_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ordenes_servicio_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas_vigentes"
      referencedColumns: ["id"]
    }
                  ]
                },"os_ejecucion": {
                  Row: {
                    "carga_id": string,"descripcion": string | null,"id": number,"item": number | null,"numero_os": string,"venta_usd": number | null
                  }
                  Insert: {
                    "carga_id": string,"descripcion"?: string | null,"id"?: never,"item"?: number | null,"numero_os": string,"venta_usd"?: number | null
                  }
                  Update: {
                    "carga_id"?: string,"descripcion"?: string | null,"id"?: never,"item"?: number | null,"numero_os"?: string,"venta_usd"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "os_ejecucion_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "os_ejecucion_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas_vigentes"
      referencedColumns: ["id"]
    }
                  ]
                },"os_etapas": {
                  Row: {
                    "avance_pct": number | null,"estatus": string | null,"fecha_texto": string | null,"id": number,"orden": number,"os_ejecucion_id": number,"valorizado_usd": number | null
                  }
                  Insert: {
                    "avance_pct"?: number | null,"estatus"?: string | null,"fecha_texto"?: string | null,"id"?: never,"orden": number,"os_ejecucion_id": number,"valorizado_usd"?: number | null
                  }
                  Update: {
                    "avance_pct"?: number | null,"estatus"?: string | null,"fecha_texto"?: string | null,"id"?: never,"orden"?: number,"os_ejecucion_id"?: number,"valorizado_usd"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "os_etapas_os_ejecucion_id_fkey"
      columns: ["os_ejecucion_id"]
isOneToOne: false
      referencedRelation: "os_ejecucion"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "activo": boolean,"creado_en": string,"email": string,"id": string,"nombre": string,"rol": Database["public"]['Enums']["rol"]
                  }
                  Insert: {
                    "activo"?: boolean,"creado_en"?: string,"email": string,"id": string,"nombre": string,"rol"?: Database["public"]['Enums']["rol"]
                  }
                  Update: {
                    "activo"?: boolean,"creado_en"?: string,"email"?: string,"id"?: string,"nombre"?: string,"rol"?: Database["public"]['Enums']["rol"]
                  }
                  Relationships: [
                    
                  ]
                },"requisiciones": {
                  Row: {
                    "area": string | null,"carga_id": string,"comentarios": string | null,"contacto": string | null,"descripcion": string | null,"especialidad": string | null,"fecha_fin": string | null,"fecha_inicio": string | null,"fecha_requerimiento": string | null,"id": number,"jefatura": string | null,"presupuesto_estimado": number | null,"probabilidad_cual": string | null,"probabilidad_num": number | null,"responsable": string | null,"usuario": string | null
                  }
                  Insert: {
                    "area"?: string | null,"carga_id": string,"comentarios"?: string | null,"contacto"?: string | null,"descripcion"?: string | null,"especialidad"?: string | null,"fecha_fin"?: string | null,"fecha_inicio"?: string | null,"fecha_requerimiento"?: string | null,"id"?: never,"jefatura"?: string | null,"presupuesto_estimado"?: number | null,"probabilidad_cual"?: string | null,"probabilidad_num"?: number | null,"responsable"?: string | null,"usuario"?: string | null
                  }
                  Update: {
                    "area"?: string | null,"carga_id"?: string,"comentarios"?: string | null,"contacto"?: string | null,"descripcion"?: string | null,"especialidad"?: string | null,"fecha_fin"?: string | null,"fecha_inicio"?: string | null,"fecha_requerimiento"?: string | null,"id"?: never,"jefatura"?: string | null,"presupuesto_estimado"?: number | null,"probabilidad_cual"?: string | null,"probabilidad_num"?: number | null,"responsable"?: string | null,"usuario"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "requisiciones_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "requisiciones_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas_vigentes"
      referencedColumns: ["id"]
    }
                  ]
                },"sst_mensual": {
                  Row: {
                    "acc_incapacitantes": number | null,"acc_leves": number | null,"acc_mortales": number | null,"anio": number,"carga_id": string,"dias_perdidos": number | null,"hht": number | null,"incidentes": number | null,"incidentes_peligrosos": number | null,"mes": number,"trabajadores": number | null
                  }
                  Insert: {
                    "acc_incapacitantes"?: number | null,"acc_leves"?: number | null,"acc_mortales"?: number | null,"anio": number,"carga_id": string,"dias_perdidos"?: number | null,"hht"?: number | null,"incidentes"?: number | null,"incidentes_peligrosos"?: number | null,"mes": number,"trabajadores"?: number | null
                  }
                  Update: {
                    "acc_incapacitantes"?: number | null,"acc_leves"?: number | null,"acc_mortales"?: number | null,"anio"?: number,"carga_id"?: string,"dias_perdidos"?: number | null,"hht"?: number | null,"incidentes"?: number | null,"incidentes_peligrosos"?: number | null,"mes"?: number,"trabajadores"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "sst_mensual_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "sst_mensual_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas_vigentes"
      referencedColumns: ["id"]
    }
                  ]
                },"venta_mensual": {
                  Row: {
                    "anio": number,"carga_id": string,"ejecutada_usd": number | null,"mes": number,"meta_usd": number | null,"ros_pct": number | null,"ros_usd": number | null
                  }
                  Insert: {
                    "anio": number,"carga_id": string,"ejecutada_usd"?: number | null,"mes": number,"meta_usd"?: number | null,"ros_pct"?: number | null,"ros_usd"?: number | null
                  }
                  Update: {
                    "anio"?: number,"carga_id"?: string,"ejecutada_usd"?: number | null,"mes"?: number,"meta_usd"?: number | null,"ros_pct"?: number | null,"ros_usd"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "venta_mensual_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "venta_mensual_carga_id_fkey"
      columns: ["carga_id"]
isOneToOne: false
      referencedRelation: "cargas_vigentes"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            "cargas_vigentes": {
                  Row: {
                    "advertencias": Json | null,"archivo_path": string | null,"creado_en": string | null,"errores": Json | null,"estado": Database["public"]['Enums']["estado_carga"] | null,"fecha_corte": string | null,"id": string | null,"metadatos": Json | null,"nombre_archivo": string | null,"plantilla": Database["public"]['Enums']["plantilla"] | null,"publicado_en": string | null,"subido_por": string | null
                  }
                  Insert: {
                           "advertencias"?: Json | null,"archivo_path"?: string | null,"creado_en"?: string | null,"errores"?: Json | null,"estado"?: Database["public"]['Enums']["estado_carga"] | null,"fecha_corte"?: string | null,"id"?: string | null,"metadatos"?: Json | null,"nombre_archivo"?: string | null,"plantilla"?: Database["public"]['Enums']["plantilla"] | null,"publicado_en"?: string | null,"subido_por"?: string | null
                         }
                        Update: {
                           "advertencias"?: Json | null,"archivo_path"?: string | null,"creado_en"?: string | null,"errores"?: Json | null,"estado"?: Database["public"]['Enums']["estado_carga"] | null,"fecha_corte"?: string | null,"id"?: string | null,"metadatos"?: Json | null,"nombre_archivo"?: string | null,"plantilla"?: Database["public"]['Enums']["plantilla"] | null,"publicado_en"?: string | null,"subido_por"?: string | null
                         }
                        Relationships: [
                    {
      foreignKeyName: "cargas_subido_por_fkey"
      columns: ["subido_por"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Functions: {
            "publicar_carga":
{ Args: { "p_carga": string }; Returns: undefined
                           }
          }
          Enums: {
            "estado_carga": "validando"|"rechazada"|"publicada"|"reemplazada","plantilla": "venta_comercial"|"gestion_comercial"|"produccion"|"sst","rol": "editor"|"cliente"|"consulta_interna"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            "estado_carga": ["validando", "rechazada", "publicada", "reemplazada"],"plantilla": ["venta_comercial", "gestion_comercial", "produccion", "sst"],"rol": ["editor", "cliente", "consulta_interna"]
          }
        }
} as const
