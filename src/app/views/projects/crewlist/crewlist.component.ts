import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup, FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';
import { KeyObject } from 'crypto';


@Component({
  selector: 'app-crewlist',
  templateUrl: './crewlist.component.html',
  styleUrls: ['./crewlist.component.scss']
})

export class CrewlistComponent implements OnInit {

  
  elearray :any =[];

  displayMode: number;
  color :string;
  modalReference: any;
  project_id: string;
  document_id: string;
  document_name: string = "";
  project_name: string = "";
  elementlength: any;
  colorcode: any;
  crewCost: any;
  theInput: any;
  theColor: any;
  shotcrewlist: any;
  unshotcrewlist: any;
  loading = false;
   isEditing: boolean = false;
  enableEditIndex = null;
  moduleInnerLoading: boolean = false;
  activevalue: any;
  jquery: any;
  $: any;
  constructor(
    private modalService: NgbModal,
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
    private navigationService: NavigationService,

  ) {

   }

   crewlist: any =[];
   crewarraylist: any =[];
   FinalCrewlist: any =[];

   DepartmentData: any =[];
   CrewlistData: any =[];
   CategoryList: any =[];
   CurrentDept: string;
   LastElement: string;

  //  FixedPayment: boolean = true;
  //  DailyBeta: boolean = true;


   ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    this.moduleInnerLoading = true;

    this.CurrentDept = 'Acting';
    this.fetchCrewlist(this.CurrentDept);

    /* 
    
    this.projectService.fetchDocumentsbyid(this.document_id)

    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
      .subscribe(
        data => {
          console.log('elements:',data.response.breakdown_categories);
          // console.log("Printing Crewlist:", data.response.crewlist);

          const CrewlistArry = data.response.crewlist;

          const grouped = groupBy(CrewlistArry, crews => crews.Department);
          
          let FinalCrewListArry = [];
          grouped.forEach((item) => {
            FinalCrewListArry[item[0].Department] = item;
            // FinalCrewListArry.push(item);
          });
          console.log('Printing Crewlist - ',CrewlistArry);
          console.log('---------');
          console.log('Printing Finalists',FinalCrewListArry);
          this.crewlist = CrewlistArry;
          this.FinalCrewlist = FinalCrewListArry;

          // this.crewlist = data.response.crewlist;
          this.elementlength = data.response.crewlist.length;
          console.log(this.elementlength);
          this.moduleInnerLoading = false;
        })


      this.color = "purple";
      function groupBy(list, keyGetter) {
          const map = new Map();
          list.forEach((item) => {
              const key = keyGetter(item);
              const collection = map.get(key);
              if (!collection) {
                  map.set(key, [item]);
              } else {
                  collection.push(item);
              }
          });
          return map;
      }

     //this.activevalue = $('#depatments_Acting').trigger("click");
     //console.log('testing',this.activevalue);
     ///////Depatment Search//////////
      $(".search").keyup(function () {
        var filter = $(this).val(), count = 0;

        $(".element-holder .element").each(function () {

            var current = $('.element').attr('data-name');
            if ($(this).text().search(new RegExp(filter, "i")) < 0) {
                $(this).fadeOut();

            } else {
                $(this).show();
                count++;
            }
        });

      }); */
    ///////Depatment Search//////////
   // $("#depatmentsearch").trigger("click");

  }

  // FETCHING CREWLIST
  fetchCrewlist(Dept) {
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
        const CrewlistArry = data.response.crewlist;
        console.log("Printing CrewlistArry: ", CrewlistArry);

        const grouped = groupBy(CrewlistArry, crews => crews.Department);
        let FinalCrewListArry = [];
        grouped.forEach((item) => {
          FinalCrewListArry[item[0].Department] = item;
          // FinalCrewListArry.push(item);
        });
        console.log("Printing FinalCrewListArry: ", FinalCrewListArry);
        this.CrewlistData = CrewlistArry;
        this.DepartmentData = FinalCrewListArry;
        
        // let LastElement = FinalCrewListArry.sort((a, b) => a.Category - b.Category);
        // let newarr = FinalCrewListArry.sort((a, b) => a.Category - b.Category);

        /* SORTING ARRAY TO GET LAST ELEMENT [LATEST CATEGORY ID] TO SAVE NEXT CAT ID */
        var sortedCategoryById = CrewlistArry.sort(function(a,b){
          return b.Id >a.Id?1:b.Id <a.Id?-1:0
        })
        this.LastElement = sortedCategoryById[0].Id;


        function groupBy(list, keyGetter) {
          const map = new Map();
          list.forEach((item) => {
              const key = keyGetter(item);
              const collection = map.get(key);
              if (!collection) {
                  map.set(key, [item]);
              } else {
                  collection.push(item);
              }
          });
          return map;
        }


        this.moduleInnerLoading = false;
        this.ShowDeptCategories(Dept);
      });
  }

  ShowDeptCategories(Dept) {
    this.CurrentDept = Dept;
    console.log("Pritinhg Details inside a changing",Dept)
    // console.log("Printing CrewlistData: ",this.CrewlistData);
    this.CategoryList = this.CrewlistData.filter((Crew)=>(Crew.Department == Dept));
    // console.log("Printing Category List: ", this.CategoryList);
    var sortedCategory = this.CategoryList.sort(function(a,b){
      return a.Category >b.Category?1:a.Category <b.Category?-1:0
    });

    console.log("Printing CatList: ", this.CategoryList);
  }


  /*
  beforeUnloadHandler(event) {
    if (this.FinalCrewlist) {
      return false;
    } else {
      return true;
    }
  }
  doBeforeUnload() {
    if (this.FinalCrewlist) {
      return false;
    } else {
      return true;
    }
  } */
  depatmentlist(obj){
    $('.depatments').attr('style','background-color: f7f7f7 !important;color: #47404f !important');
    $('#depatments_'+obj).attr('style','background-color: #0095fc !important;color: #fff !important');
    $('.depatmentdetails').attr('style','display: none !important');
    $('#depatmentdetails_'+obj).attr('style','display: block !important');
  }

  editCategory(CrewCat) {

    console.log(CrewCat);

    this.projectService.updateDocumentCategoryById(this.project_id,this.document_id,CrewCat)
    .subscribe(
      data => {
          if(data.success == true) {
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              // this.ngOnInit();
              this.fetchCrewlist(this.CurrentDept);
              $('#popupclose').css('display','none');
          }
          this.loading = false;
      },
      error => {
          this.loading = false;
      });
    return false;
  }

  editCategory_v1(id,Category:string,ArtistName:string,Email:string,Phone:string,Tier:string,Price:string,Department:string,Duble:string,Spciel:string,Sunday:string) {
    var catId = id;
    this.projectService.updateDocumentCategory(this.project_id,this.document_id,catId,Category,ArtistName,Email,Phone,Department,Tier,Price,Duble,Spciel,Sunday)
    .subscribe(
      data => {
          if(data.success == true) {
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              // this.ngOnInit();
              this.fetchCrewlist(this.CurrentDept);
              $('#popupclose').css('display','none');
          }
          this.loading = false;
      },
      error => {
          this.loading = false;
      });

  }
  closepop(){
    $("#popupclose").hide();
  }

  SelectFixedPayment(IsFixedPayment, CatgIndx){
    console.log(this.CategoryList);
    this.CategoryList[CatgIndx].IsFixedPayment = IsFixedPayment;
    // this.FixedPayment = IsFixedPayment;
    // setTimeout(x => console.log("Printing FixedPayment After: ", this.FixedPayment), 50);
  }
  SelectCallSheetRates(IsCallSheetRates, CatgIndx){
    this.CategoryList[CatgIndx].IsCallSheetRates = IsCallSheetRates;
    // this.DailyBeta = IsDailyBeta;
    // setTimeout(x => console.log("Printing DailyBeta After: ", this.DailyBeta), 50);
  }
  SelectDailyPayment(IsDailyBeta, CatgIndx){
    this.CategoryList[CatgIndx].IsDailyBeta = IsDailyBeta;
    // this.DailyBeta = IsDailyBeta;
    // setTimeout(x => console.log("Printing DailyBeta After: ", this.DailyBeta), 50);
  }




  crewFormControl = new FormControl('', [Validators.required]);
  crewCostFormControl = new FormControl('',[Validators.required])
  crewDepartmentFormControl = new FormControl('',[Validators.required])
  crewTierFormControl = new FormControl('',[Validators.required])
  crewArtistFormControl = new FormControl('',[Validators.required])
  crewEmailFormControl = new FormControl('',[Validators.required])
  crewPhoneFormControl = new FormControl('',[Validators.required])
  crewDubleCostFormControl = new FormControl('',[Validators.required])
  crewSpcielCostFormControl = new FormControl('',[Validators.required])
  crewSundayCostFormControl = new FormControl('',[Validators.required])
  createcrew(crewFormControl: FormControl,crewDepartmentFormControl: FormControl,crewTierFormControl: FormControl,crewArtistFormControl: FormControl,crewEmailFormControl: FormControl,crewPhoneFormControl: FormControl,crewDubleCostFormControl: FormControl,crewSpcielCostFormControl: FormControl,crewSundayCostFormControl: FormControl){
    this.crewCost = $('#crewCost').val();
    this.crewDepartmentFormControl = $('#crewDepartment').val();


    // return false;

    this.crewlist.push(
      {
        Id: this.elementlength + 1,
        Category: this.crewFormControl.value,
        Department: this.crewDepartmentFormControl,
        Tier: this.crewTierFormControl.value,
        ArtistName: this.crewArtistFormControl.value,
        Email: this.crewEmailFormControl.value,
        Phone: this.crewPhoneFormControl.value,
        Duble: this.crewDubleCostFormControl.value,
        Spciel: this.crewSpcielCostFormControl.value,
        Sunday: this.crewSundayCostFormControl.value,
        costStatus: 1,
        Price: this.crewCost,
      }
    )
    // this.projectService.updateDocumentCrewlistById(this.document_id, this.crewlist)
    this.projectService.cloneCrewCategory(this.document_id, this.crewlist)
    .subscribe(
        data => {
            console.log(data);
            if(data.success == true) {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.modalReference.close('added');
                this.fetchCrewlist(this.crewDepartmentFormControl);
                // this.ngOnInit();
                //window.location.reload();
            }
            this.loading = false;
        },
        error => {
            this.loading = false;
        });

  }

  closeResult = '';

  crewDepartmentsFormControl = new FormControl('',[Validators.required])
  createcrewss(crewFormControl: FormControl,crewDepartmentsFormControl: FormControl){
    this.crewDepartmentsFormControl = $('#crewDepartments').val();
    //alert(this.crewDepartmentsFormControl);

    // return false;

    this.crewlist.push(
      {
        Id: this.elementlength + 1,

        Category: this.crewFormControl.value,
        Department: this.crewDepartmentsFormControl,
        Tier: this.crewTierFormControl.value,
        costStatus: 1,
        Price: this.crewCost,
      }
    )
    this.projectService.updateDocumentCrewlistById(this.document_id, this.crewlist)
    .subscribe(
        data => {
            console.log('testing',data);
            if(data.success == true) {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.modalReference.close('added');
                window.location.reload();
            }
            this.loading = false;
        },
        error => {
            this.loading = false;
        });

  }

  save() {
    this.isEditing = false;
    this.enableEditIndex = null;
  }

  cancel() {
    this.isEditing = false;
    this.enableEditIndex = null;
  }






  open(newcrew) {
    this.modalReference = this.modalService.open(newcrew, {ariaLabelledBy: 'modal-basic-title',size: 'md'})
    this.modalReference.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  cloneCategory(CategoryDetails) {
    
    let CatId = CategoryDetails.Id;
    // this.projectService.fetchCategoryDetailsById(this.document_id, CategoryId, )
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
        let CrewList = data.response.crewlist;
        let CurrentCategory = CrewList.find((c) =>(c.Id == CatId));

        // ASSIGNING VALUES TO CREW LIST ARRAY
        // let ClonedCrew = [];
        let ClonedCrew = {
            Id: this.LastElement + 1,
            Department: CurrentCategory.Department,
            Category: CurrentCategory.Category,
            Tier: CurrentCategory.Tier,
            ArtistName: '',
            Email: '',
            Phone: '',
            // DoubleCost: CurrentCategory.DoubleCost,
            // SpecialCost: CurrentCategory.SpecialCost,
            // SundayCost: CurrentCategory.SundayCost,
            // costStatus: CurrentCategory.costStatus,
            Price: CurrentCategory.Price
        }

        console.log("Printing Current Crewlist: ", ClonedCrew);
        this.projectService.cloneCrewCategory(this.document_id, ClonedCrew)
        .subscribe(
            data => {
              console.log("Printing Cloned Ret Data: ", ClonedCrew);
              this.fetchCrewlist(CurrentCategory.Department);
            },
            error => {
                this.loading = false;
            });


      },
      error => {
          // this.loading = false;
      }
    );

    // CREATE DUPLICATE ENTRY BY UPDATING THE DOCUMENT CREWLIST ARRAY
    /* 
    this.crewlist.push(
      {
        Id: this.elementlength + 1,
        Category: this.crewFormControl.value,
        Department: this.crewDepartmentFormControl,
        Tier: this.crewTierFormControl.value,
        ArtistName: this.crewArtistFormControl.value,
        Email: this.crewEmailFormControl.value,
        Phone: this.crewPhoneFormControl.value,
        Duble: this.crewDubleCostFormControl.value,
        Spciel: this.crewSpcielCostFormControl.value,
        Sunday: this.crewSundayCostFormControl.value,
        costStatus: 1,
        Price: this.crewCost,
      }
    )
    this.projectService.updateDocumentCrewlistById(this.document_id, this.crewlist)
    .subscribe(
        data => {
            console.log(data);
            if(data.success == true) {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.modalReference.close('added');
                this.ngOnInit();
                //window.location.reload();
            }
            this.loading = false;
        },
        error => {
            this.loading = false;
        }); */
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

}
