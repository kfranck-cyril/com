import { Injectable } from '@angular/core';
import {BaseService} from "./base.service";
import {HttpClient} from "@angular/common/http";
import { KeycloakService } from 'keycloak-angular';
import {map} from "rxjs/operators";
import {User} from "../models/user";


@Injectable({
  providedIn: 'root'
})
export class UserService  extends BaseService{

  constructor(private keycloak: KeycloakService ,public http: HttpClient) {
    super(http);
  }


  getUsernameInkeycloackService(): string {

    return this.keycloak.getUsername();
  }

  logout(url) {
    this.keycloak.logout(url);
  }

  canAccessTheCandleModule(): boolean {
    return this.keycloak.isUserInRole('can_access_the_candle_module');
  }


  canAccessTheCandleModuleKPI(): boolean {
    return this.keycloak.isUserInRole('can_access_the_homologation_kpi');
  }


  canAccessTheCandle(): boolean {
    return this.keycloak.isUserInRole('can_access_the_candle_module');
  }

  canViewControlesPageManagement(): boolean {
    return this.keycloak.isUserInRole('can_view_controles_page_management');
  }

  canViewTestsPageManagement(): boolean {
    return this.keycloak.isUserInRole('can_view_tests_page_management');
  }

  canAddAControle(): boolean {
    return this.keycloak.isUserInRole('can_add_a_controle');
  }

  canAddATest(): boolean {
    return this.keycloak.isUserInRole('can_add_a_test');
  }

  canEditAControle(): boolean {
    return this.keycloak.isUserInRole('can_edit_a_controle');
  }

  canEditATest(): boolean {
    return this.keycloak.isUserInRole('can_edit_a_test');
  }

  canDeleteAControle(): boolean {
    return this.keycloak.isUserInRole('can_delete_a_controle');
  }

  canDeleteATest(): boolean {
    return this.keycloak.isUserInRole('can_delete_a_test');
  }

  canUploadFilesControle(): boolean {
    return this.keycloak.isUserInRole('can_upload_files_candle');
  }

  canReplayAControle(): boolean {
    return this.keycloak.isUserInRole('can_replay_a_controle_candle');
  }


  canAccessTheCommissionModule(): boolean {
    return this.keycloak.isUserInRole('can_access_the_commission_module');
  }

  canAccessTheHomologationModule(): boolean {
    return this.keycloak.isUserInRole('can_access_the_homologation_module');
  }

  canViewTheDataSourceOverview() : boolean{
    return this.keycloak.isUserInRole('can_view_the_data_source_overview');
  }

  canActivateADataSource():boolean{
    return this.keycloak.isUserInRole('can_activate_a_data_source');
  }

  canAddANewDataSource():boolean{
    return this.keycloak.isUserInRole('can_add_a_new_data_source'); 
  }


  canAddANewProductLine():boolean{
    return this.keycloak.isUserInRole('can_add_a_new_product_line'); 
  }


  canAddAPrimaryDataSourceOnProductLine():boolean{
    return this.keycloak.isUserInRole('can_add_a_primary_data_source_on_product_line'); 
  }
  
  canAddASecondaryDataSourceOnProductLine():boolean{
    return this.keycloak.isUserInRole('can_add_a_secondary_data_source_on_product_line'); 
  }

  canAddCommissionRules():boolean{
    return this.keycloak.isUserInRole('can_add_commission_rules'); 
  }

  canAddComputedFieldToDataSourceOnProductLine():boolean{
    return this.keycloak.isUserInRole('can_add_computed_field_to_data_source_on_product_line'); 
  }

  canAddSettingsToDataSourceOnProductLine():boolean{
    return this.keycloak.isUserInRole('can_add_settings_to_data_source_on_product_line'); 
  }

  canDeleteSettingsToDataSourceOnANeverUsedProductLine():boolean{
    return this.keycloak.isUserInRole('can_delete_settings_to_data_source_on_a_never_used_product_line'); 
  }

  

  canAddValidateAnAdditionalDataSource():boolean{
    return this.keycloak.isUserInRole('can_add_validate_an_additional_data_source'); 
  }
  
  canArchiveAnUsedProductLine():boolean{
    return this.keycloak.isUserInRole('can_archive_an_used_product_line'); 
  }
  
  canDeactivateActivateRules():boolean{
    return this.keycloak.isUserInRole('can_deactivate_activate_rules'); 
  }
  
  canDeactivateAdataSource():boolean{
    return this.keycloak.isUserInRole('can_deactivate_a_data_source'); 
  }

  canDeleteANeverUsedCommissionRules():boolean{
    return this.keycloak.isUserInRole('can_delete_a_never_used_commission_rules'); 
  }

  canDeleteANeverUsedDataSource():boolean{
    return this.keycloak.isUserInRole('can_delete_a_never_used_data_source'); 
  }

  canDeleteANeverUsedPrimaryDataSourceOnProductLine():boolean{
    return this.keycloak.isUserInRole('can_delete_a_never_used_primary_data_source_on_product_line'); 
  }

  canDeleteASecondaryDataSourceOnProductLine():boolean{
    return this.keycloak.isUserInRole('can_delete_a_secondary_data_source_on_product_line'); 
  }

  canDeleteComputedFieldToDataSourceOnANeverUsedProductLine():boolean{
    return this.keycloak.isUserInRole('can_delete_computed_field_to_data_source_on_a_never_used_product_line'); 
  }


  canEditAPrimaryDataSourceOnProductLine():boolean{
    return this.keycloak.isUserInRole('can_edit_a_primary_data_source_on_product_line'); 
  }


  canEditAproductLine():boolean{
    return this.keycloak.isUserInRole('can_edit_a_product_line'); 
  }

  
  canEditCommissionRules():boolean{
    return this.keycloak.isUserInRole('can_edit_commission_rules'); 
  }

  
  canViewAnAdditionalDataSourceMenu():boolean{
    return this.keycloak.isUserInRole('can_view_an_additional_data_source_menu'); 
  }

  canViewCommissionRules():boolean{
    return this.keycloak.isUserInRole('can_view_commission_rules'); 
  }
  
  canViewTheDataLinkDashbord():boolean{
    return this.keycloak.isUserInRole('can_view_the_data_link_dashbord'); 
  }
  
  canViewTheOverviewPage():boolean{
    return this.keycloak.isUserInRole('can_view_the_overview_page'); 
  }
  
  
  //comission fixe

  canAddRowGrille():boolean{
    return this.keycloak.isUserInRole("can_add_row_grille")
  }

  canDeleteAGrilleRow():boolean{

    return this.keycloak.isUserInRole("can_delete_a_grille_row")

  }

  canAccessTheComissionFixeModule():boolean{
    return this.keycloak.isUserInRole('can_access_the_comission_fixe_module');
  }

  canAddGradeSharingGrossiste():boolean{
    return this.keycloak.isUserInRole("can_add_grade_sharing_grossiste")
  }

  canDeleteGradeSharingGrossiste():boolean{
    return this.keycloak.isUserInRole("can_delete_grade_sharing_grossiste")
  }
  
  canAddTauxRipsiGrossiste():boolean{
    return this.keycloak.isUserInRole("can_add_taux_ripsi_grossiste")
  }
  
  canDeleteTauxRipsiGrossiste():boolean{
    return this.keycloak.isUserInRole("can_delete_taux_ripsi_grossiste")
  }

  canAddDefaultSharingGrossiste():boolean{
    return this.keycloak.isUserInRole("can_add_default_sharing_grossiste")
  }
  
  canAddDefaultRipsiGrossiste():boolean{
    
    return this.keycloak.isUserInRole("can_add_default_ripsi_grossiste") 
  }


  canAddGradeSharingAgent():boolean{
    return this.keycloak.isUserInRole("can_add_grade_sharing_agent")
  }

  canDeleteAGradeSharingAgent():boolean{
    return this.keycloak.isUserInRole("can_delete_a_grade_sharing_agent");
  }

  canAddGradeRipsiAgent():boolean{
    return this.keycloak.isUserInRole("can_delete_a_grade_sharing_agent");
  }

  canDeleteGradeRipsiAgent():boolean{
    return this.keycloak.isUserInRole("can_delete_grade_ripsi_agent")
  }

  canAddDefaultSharingAgent():boolean{
    return this.keycloak.isUserInRole("can_add_default_sharing_agent");
  }
  
  canAddDefaultRipsiAgent():boolean{
    return this.keycloak.isUserInRole("can_add_default_ripsi_agent");
  }


  //Observability module

  canAccessTheObservabilityModule(): boolean {
    return this.keycloak.isUserInRole('can_access_the_observability_module');
  }

  
  public  _getById(id: string){
    return this.getDataWithParams(`users/${id}`,{include: [{relation: 'role'}]})
      .pipe(map(res => {
        return res;
      }));
  }
  public _update(data: User) {
    return this.update(`users/${data.id}`, data)
      .pipe(map(res => {
        return res;
      }));
  }
}
