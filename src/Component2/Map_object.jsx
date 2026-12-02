


function Map_object() {

    let Arrray = [

         {
            id:101, sname:"Ashwini", contact:19203334,

            subjects:['Java', 'SQL','Spring'],
            marks:[66,89,90],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"Mech",
                year:"2nd yr",
            },

            address:{
                city:"At: Pusad",
                area:"Subhash Ward"
            }
         },

         {
            id:102, sname:"Gayatri", contact:906503334,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[34,79,80],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"Mech",
                year:"2nd yr",
            },
            address:{
                city:"At: Pusad",
                area:"Shrirampur"
            }
         },

         {
            id:103, sname:"Simran", contact:123456987,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[89,59,78],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"Elect",
                year:"3rd yr",
            },
            address:{
                city:"At: Pusad",
                area:"Shrirampur"
            }
         },

                  {
            id:104, sname:"Sumit", contact:987234464,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[90,99,98],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"CS",
                year:"2nd yr",
            },
            address:{
                city:"At: Pusad",
                area:"Subhash Ward"
            }
         },

                  {
            id:105, sname:"Prachi", contact:8956256987,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[26,36,54],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"Mech",
                year:"3rd yr",
            },
            address:{
                city:"At: Pusad",
                area:"Aasegaonkar"
            }
         },

                            {
            id:106, sname:"komal", contact: 4567256987,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[45,96,94],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"AI",
                year:"4th yr",
            },
            address:{
                city:"At: Pusad",
                area:"Main Market"
            }
         },

                                    {
            id:107, sname:"Vaishnvi", contact:111156987,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[67,89,90],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"Civil",
                year:"1st yr",
            },
            address:{
                city:"At: Pusad",
                area:"Karla"
            }
         },


    {
            id:108, sname:"Aarti", contact:2223566987,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[96,23,56],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"Mech",
                year:"1st yr",
            },
            address:{
                city:"At: Pusad",
                area:"Karla"
            }
         },

         {
            id:109, sname:"Shravni", contact:8865966987,

                        subjects:['Java', 'SQL','Spring'],
                        marks:[22,33,66],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"CS",
                year:"3rd yr",
            },
            address:{
                city:"At: Pusad",
                area:"Karla"
            }
         },

         {
            id:110, sname:"Jaya", contact:26566987,

                        subjects:['Java', 'SQL','Spring'],
                        marks:["80,40,60"],

            college:{

                collegeName:"BNCOE",
                collegeAddress:"Pusad",
                branchName:"Civil",
                year:"1st yr",
            },
            address:{
                city:"At: Pusad",
                area:"Shrirampur"
            }
         }

    ]
  return (
    <>

    <h1>Student Details</h1>
    <table border={1}>
        <thead>

            <tr>

            <th>ID</th>
            <th>NAME</th>
            <th>CONTACT</th>
            <th>SUBJECTS</th>
            <th>MARKS</th>

            </tr>

       </thead>

       <tbody>

        {

            Arrray.map((ar,i)=>
            <tr key={i}>
                <td>{ar.id}</td>
                <td>{ar.sname}</td>
                <td>{ar.contact}</td>
                <td>{ar.subjects.join(" , ")}</td>
                <td>{ar.marks.join(" , ")}</td>


            </tr>
            )


        }
       </tbody>
    </table><br />


        <h1>College Details</h1>
    <table border={2}>
        <thead>
            <tr>
                <th>CollegeName</th>
                <th>CollegeAddress</th>
                <th>Branch</th>
                <th>Year</th>
            </tr>

        </thead>

        <tbody>
                {
                Arrray.map((aa,i)=>
                <tr key={i}>
                    <td>{aa.college.collegeName}</td>
                    <td>{aa.college.collegeAddress}</td>
                    <td>{aa.college.branchName}</td>
                    <td>{aa.college.year}</td>

                </tr>
                )
                }
        </tbody>
    </table><br />


                <h1>Address Details</h1>
    <table border={2}>
        <thead>
                <tr>
                    <th>City</th>
                    <th>Area</th>
                </tr>
        </thead>

        <tbody>
            {

                Arrray.map((bb,i)=>
                <tr key={i}>
                    <th>{bb.address.city}</th>
                    <th>{bb.address.area}</th>

                </tr>
                )
            }
        </tbody>
    </table>
    </>
  )
}

export default Map_object