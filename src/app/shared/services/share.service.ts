import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ShareService {

  constructor() { }


  // elements: any[] = [
  //   {
  //     id: 2,
  //     name: 'Extras',
  //     elementlist:[
  //       {
  //         list: ['American','Stan']
  //         // list2: 'Stan',
  //       }
  //     ] 

  //   },
  //   {
  //     id: 3,
  //     name: 'Makeup',
  //     elementlist:[
  //       {
  //         list: ['comb','lipstick','powder','facewash','sanitizer']
    
  //       }
  //     ] 

  //   },
  //   {
  //     id: 4,
  //     name: 'props',
  //     elementlist:[
  //       {
  //         list: ['pen','bike'] 
  //       }
  //     ] 
  //   },
  //   {
  //   id: 5,
  //     name: 'SetDressing',
  //     elementlist:[
  //       {
  //         list: ['mi','redmi']
          
  //       }
  //     ] 
  //   },
  //   {
  //   id: 6,
  //     name: 'Costume',
  //     elementlist:[
  //       {
  //         list: ['mi','redmi']
          
  //       }
  //     ] 
  //   },
  //   {
  //         id: 7,
  //           name: 'Vehicles',
  //           elementlist:[
  //             {
  //               list: ['mi','redmi']                
  //             }
  //           ] 
  //         },
  //         {
  //           id: 8,
  //             name: 'Stunts',
  //             elementlist:[
  //               {
  //                 list: ['mi','redmi']
                  
  //               }
  //             ] 
  //           }
  // ];

  // elementslist:    any[] =[
  //   {

  //     id: 123,
  //     name: 'vimal',
  //     scene: 3
      

  //   },

  //   {
      
  //     id: 123,
  //     name: 'sekhar',
  //     scene: 4

  //   },
  //   {
      
  //     id: 123,
  //     name: 'dolly',
  //     scene: 5

  //   },
  //   {
      
  //     id: 4,
  //     name: 'raghul',
  //     scene: 6

  //   },
  //   {
      
  //     id: 123,
  //     name: 'sekhar',
  //     scene: 4
  //   },
  //   {
      
  //     id: 123,
  //     name: 'dolly',
  //     scene: 5

  //   },
  //   {
      
  //     id: 4,
  //     name: 'raghul',
  //     scene: 6

  //   }

  // ]


  // elementname: any[] = [
  //   {
  //     id: 1,
  //       name: 'caste members',
  //       elementmembers:[
  //         {
  //           list: ['rahul','ramesh','suresh','mukesh']
  //         }
  //       ]
  //   }
  // ]


  
  scenesList: any[] =[
    {
      _id: "1234",
      scenesList :{
      scene_id:'1',
      locations: [ "OOTY", "MYSORE","CHENNAI","KASI"],
      characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA",
      "RAJINIKANTH","SOUNDARYA","RAMYA","SANDEEP","KRISHNA","SOMEHSH",,"PRABHAS","MAHESH BABU","ALLU ARJUN","MEGA"
    ],
      elements: [],
      scene_heading: {
        div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
        type: "scenetitle",
        numbering: "2",
        content: {
            en: "Bigg Boss Season 4 - Week 2"
        },
      },
      scene_body: [
        {
          slugline_id:'1',
          context: 'EXT',
          slugline_heading: 'LOST THE BIRD VIEW ',
          sequence: 'MORNING',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          slugline_locations: 'OOTY',
          content:'DIVING TO THE MARS',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        },
        {
          id: 6,
          name: 'props',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        },
        {
          id: 7,
          name: 'setting',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'2',
          context: 'EXT',
          slugline_heading: 'KILLING GIRLFRIEND HEART',
          sequence: 'DAY',
          slugline_locations: 'MYSORE',
          slugline_characters: ["RAJINIKANTH","SOUNDARYA","RAMYA","SANDEEP","KRISHNA","PAWAN","NIVETHA"],
          content:'ANCIENT MISTAKES',
          slugline_elements: [
            {
                  id: 1,
                  name: 'COSTUMES',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'STUNTS',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'SET DRESSING',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'SPECIAL EFFECTS',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'OPTICAL FX',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'3',
          context: 'EXT',
          slugline_heading: 'FAULT IN OUR STARS ',
          sequence: 'AFTERNOON',
          slugline_locations: 'CHENNAI',
          slugline_characters: ["SOMEHSH","PRABHAS","MAHESH BABU","ALLU ARJUN","MEGA","PAWAN","NIVETHA"],
          content:'MISTAKES',
          slugline_elements: [
            {
                  id: 1,
                  name: 'MECHANICAL FX ',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'VISULAL FX ',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'ANIMAL HANDLER',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'SOUND',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'MUSIC',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'4',
          context: 'EXT',
          slugline_heading: 'HAASAN',
          sequence: 'NIGHT',
          slugline_locations: 'KASI',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          content:'KAMAL HAASAN',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'5',
          context: 'EXT',
          slugline_heading: 'KILLING',
          sequence: 'EARLY MORNING',
          slugline_locations: 'KURNOOL',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          content:'PROPOSING',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'6',
          context: 'EXT',
          slugline_heading: 'RACING',
          sequence: 'MID NIGHT',
          slugline_locations: 'MADHURI',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          content:'ANCIENT MISTAKES',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'7',
          context: 'EXT',
          slugline_heading: 'JUMPING',
          sequence: 'AFTERNOON',
          slugline_locations: 'DELHI',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          content:'ANCIENT MISTAKES',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'8',
          context: 'EXT',
          slugline_heading: 'PROPOSING',
          sequence: 'EVENING',
          slugline_locations: 'CALICUTTA',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          content:'ANCIENT MISTAKES',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'9',
          context: 'EXT',
          slugline_heading: 'ROMANCE',
          sequence: 'MORNING',
          slugline_locations: 'HORSELY HILLS',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          content:'ANCIENT MISTAKES',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        },
        {
          slugline_id:'10',
          context: 'EXT',
          slugline_heading: 'CHASING',
          sequence: 'EVENING',
          slugline_locations: 'BRIDGE',
          slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
          content:'ANCIENT MISTAKES',
          slugline_elements: [
            {
                  id: 1,
                  name: 'vehicles',
                  elementlist:
                        {
                            list: ['car','bike']
                        }
                
    
            },
            {
              id: 2,
              name: 'pets',
              elementlist:
                    {
                        list: ['dog','cat']
                    }
            

        },
        {
          id: 3,
          name: 'spl vehicle',
          elementlist:
                {
                    list: ['helicopter','plane']
                }


        },
        {
          id: 4,
          name: 'vfx',
          elementlist:
                {
                    list: ['hen','parrot']
                }


        },
        {
          id: 5,
          name: 'costume',
          elementlist:
                {
                    list: ['shirt','pant']
                }


        }
          ]
        }
        
      ],
      htmlContent: "story",
        }
    }
  ]

}
    // {
    //   scene_id:'2',
    //   scene_heading: {
    //     div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
    //     type: "scenetitle",
    //     numbering: "2",
    //     content: {
    //         en:  "FIGHTING IN THE BEACH",
    //     },
    //   },
    
    //   scene_body: [
    //     {
    //       slugline_id:'1',
    //       context: 'EXT',
    //       slugline_heading: 'LOST THE BIRD VIEW ',
    //       sequence: 'MORNING',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       slugline_locations: 'OOTY',
    //       content:'SEARCHING FOR STONE TO HIT ENEMY HEAD ',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'ADDITIONAL LABOUR',
    //               elementlist:
    //                     {
    //                         list: ['SURESH','RAMESH','PAUL','STEPHEN','BASHA','KINLEY','WALKER','PUNISHER']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'GREENERY',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'SCENE SETTINGS',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'CREW MEMBERS',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'NOTES',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     },
    //     {
    //       id: 6,
    //       name: 'SECURITY',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     },
    //     {
    //       id: 7,
    //       name: 'MISCELLENOUS',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'2',
    //       context: 'EXT',
    //       slugline_heading: 'SEARCHING FOR ENEMY SHIPS',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["TOM CRUISE","ELIZBETH JERFSON","PAP JAMESON","LAWRSON","JOHN","BIG DOG","TUKASHU"],
    //       content:'DEADLY VIRUS ATTACKET ALL OVER THE WORLD AND US SHIP CREW DOCOTR FOUND THE ANTITODE ENEMY ARE TRYING TAKE THAT ANTITODE',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'FOOD',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'VEHICLES',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'VFX',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'ADDITONAL LABOUR',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'STUNTS',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'3',
    //       context: 'EXT',
    //       slugline_heading: 'EARTH',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'4',
    //       context: 'EXT',
    //       slugline_heading: 'HAASAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'5',
    //       context: 'EXT',
    //       slugline_heading: 'HAASAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'6',
    //       context: 'EXT',
    //       slugline_heading: 'HAASAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'7',
    //       context: 'EXT',
    //       slugline_heading: 'HAASAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'8',
    //       context: 'EXT',
    //       slugline_heading: 'HAASAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'9',
    //       context: 'EXT',
    //       slugline_heading: 'HAASAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'10',
    //       context: 'EXT',
    //       slugline_heading: 'HAASAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SIRI","BHARGAVI","UMA","SARNYA","THULASI"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     }
        
    //   ]
    // },
    // {
    //   scene_id:'3',
    //   scene_heading: {
    //     div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
    //     type: "scenetitle",
    //     numbering: "2",
    //     content: {
    //         en:  "FIGHTING IN THE BEACH",
    //     },
    //   },
    //   scene_body: [
    //     {
    //       slugline_id:'1',
    //       context: 'EXT',
    //       slugline_heading: 'LOST ',
    //       sequence: 'MORNING',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       slugline_locations: 'OOTY',
    //       content:'DIVING TO THE MARS',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'2',
    //       context: 'EXT',
    //       slugline_heading: 'ASURAN',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'3',
    //       context: 'EXT',
    //       slugline_heading: 'MANMADHUDU',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'4',
    //       context: 'EXT',
    //       slugline_heading: 'BAHUBHALI',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     }
        
    //   ]
    // },
    // {
    //   scene_id:'4',
    //   scene_heading: {
    //     div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
    //     type: "scenetitle",
    //     numbering: "2",
    //     content: {
    //         en:  "FIGHTING IN THE BEACH",
    //     },
    //   },
    //   scene_body: [
    //     {
    //       slugline_id:'1',
    //       context: 'EXT',
    //       slugline_heading: 'BIRD',
    //       sequence: 'MORNING',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       slugline_locations: 'OOTY',
    //       content:'DIVING TO THE MARS',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'2',
    //       context: 'EXT',
    //       slugline_heading: 'KHUSI',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'3',
    //       context: 'EXT',
    //       slugline_heading: 'VALI',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'4',
    //       context: 'EXT',
    //       slugline_heading: 'CHENNAI EXPRESS',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     }
        
    //   ]
    // },
    // {
    //   scene_id:'5',
    //   scene_heading: {
    //     div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
    //     type: "scenetitle",
    //     numbering: "2",
    //     content: {
    //         en:  "FIGHTING IN THE BEACH",
    //     },
    //   },
    //   scene_body: [
    //     {
    //       slugline_id:'1',
    //       context: 'EXT',
    //       slugline_heading: 'MARS ',
    //       sequence: 'MORNING',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       slugline_locations: 'OOTY',
    //       content:'DIVING TO THE MARS',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'2',
    //       context: 'EXT',
    //       slugline_heading: 'MOON',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'3',
    //       context: 'EXT',
    //       slugline_heading: 'PANAMA',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'4',
    //       context: 'EXT',
    //       slugline_heading: 'DELHI',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     }
        
    //   ]
    // },
    // {
    //   scene_id:'6',
    //   scene_heading: {
    //     div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
    //     type: "scenetitle",
    //     numbering: "2",
    //     content: {
    //         en:  "FIGHTING IN THE BEACH",
    //     },
    //   },
    //   scene_body: [
    //     {
    //       slugline_id:'1',
    //       context: 'EXT',
    //       slugline_heading: 'VIEW ',
    //       sequence: 'MORNING',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       slugline_locations: 'OOTY',
    //       content:'DIVING TO THE MARS',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'2',
    //       context: 'EXT',
    //       slugline_heading: 'MYSORE',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'3',
    //       context: 'EXT',
    //       slugline_heading: 'JABBALA',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'4',
    //       context: 'EXT',
    //       slugline_heading: 'helicopter',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     }
        
    //   ]
    // },
    // {
    //   scene_id:'7',
    //   scene_heading: {
    //     div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
    //     type: "scenetitle",
    //     numbering: "2",
    //     content: {
    //         en:  "FIGHTING IN THE BEACH",
    //     },
    //   },
    //   scene_body: [
    //     {
    //       slugline_id:'1',
    //       context: 'EXT',
    //       slugline_heading: 'KGF',
    //       sequence: 'MORNING',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       slugline_locations: 'OOTY',
    //       content:'DIVING TO THE MARS',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'2',
    //       context: 'EXT',
    //       slugline_heading: 'PANJA',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'3',
    //       context: 'EXT',
    //       slugline_heading: 'DYING EARTH',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'4',
    //       context: 'EXT',
    //       slugline_heading: 'IPL',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     }
        
    //   ]
    // },
    // {
    //   scene_id:'8',
    //   scene_heading: {
    //     div_id: "1bdfgr66-aecc-41a0-aad6-e72ea4986547e",
    //     type: "scenetitle",
    //     numbering: "2",
    //     content: {
    //         en:  "FIGHTING IN THE BEACH",
    //     },
    //   },
    //   scene_body: [
    //     {
    //       slugline_id:'1',
    //       context: 'EXT',
    //       slugline_heading: 'SUNRISE ',
    //       sequence: 'MORNING',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       slugline_locations: 'OOTY',
    //       content:'DIVING TO THE MARS',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'2',
    //       context: 'EXT',
    //       slugline_heading: 'RAINBOW',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'3',
    //       context: 'EXT',
    //       slugline_heading: 'RAINING',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     },
    //     {
    //       slugline_id:'4',
    //       context: 'EXT',
    //       slugline_heading: 'BUILDING',
    //       sequence: 'DAY',
    //       slugline_locations: 'MYSORE',
    //       slugline_characters: ["KAMAL HAASAN","SEKHAR JABBALA","SHRUTHI HAASAN","SURESH","SIDDARTH","PAWAN","NIVETHA"],
    //       content:'ANCIENT MISTAKES',
    //       slugline_elements: [
    //         {
    //               id: 1,
    //               name: 'vehicles',
    //               elementlist:
    //                     {
    //                         list: ['car','bike']
    //                     }
                
    
    //         },
    //         {
    //           id: 2,
    //           name: 'pets',
    //           elementlist:
    //                 {
    //                     list: ['dog','cat']
    //                 }
            

    //     },
    //     {
    //       id: 3,
    //       name: 'spl vehicle',
    //       elementlist:
    //             {
    //                 list: ['helicopter','plane']
    //             }


    //     },
    //     {
    //       id: 4,
    //       name: 'vfx',
    //       elementlist:
    //             {
    //                 list: ['hen','parrot']
    //             }


    //     },
    //     {
    //       id: 5,
    //       name: 'costume',
    //       elementlist:
    //             {
    //                 list: ['shirt','pant']
    //             }


    //     }
    //       ]
    //     }
        
    //   ]
    // },
  





