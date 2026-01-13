var total=0,solsav=0,winsav=0,costtotal=0,prevtot=0;
    function per(){

        const topcontainer=document.getElementById("topTable");
        
        const reqtable=document.createElement("table");
        reqtable.id="energyTable";
        const reqthead=document.createElement("thead");
        reqthead.innerHTML=`
             <tr>
                <th>Type</th>
                <th>C1</th>
                <th>C2</th>
                <th>C3</th>
                <th>C4</th>
                <th>C5</th>
                <th>Total</th>
            </tr>
        `;
        const reqtbody=document.createElement("tbody");
        var C1 = parseFloat(document.getElementById("val1").value || 0);
        var C2 = parseFloat(document.getElementById("val2").value || 0);
        var C4 = parseFloat(document.getElementById("val4").value || 0);
        var C5 = parseFloat(document.getElementById("val5").value || 0);
        total = C1+C2+C4+C5;

        if(topcontainer){
            if(total!=prevtot){
                topcontainer.innerHTML="";
            }
        }

        var reqrow=document.createElement('tr');
        var perc=(parseFloat(document.getElementById('percent').value || 0)/100);
        reqrow.innerHTML=`
                <td>Reqirement total</td>
                <td>${C1}</td>
                <td>${C2}</td>
                <td>0</td>
                <td>${C4}</td>
                <td>${C5}</td>
                <td>${total}</td>
        `;
        reqtbody.appendChild(reqrow);
        var sc1,sc4,wc1,wc2,wc4,wc5;
        
       
        reqrow=document.createElement('tr');
        var solarunits=(total*perc); 
        sc1=Math.round(solarunits*0.22);
        sc4=Math.round(solarunits*0.78);
        reqrow.innerHTML=`
                <td>Solar(${perc*100}%)</td>
                <td>${sc1}</td>
                <td>0</td>
                <td>0</td>
                <td>${sc4}</td>
                <td>0</td>
                <td>${sc1+sc4}</td>
        `;
        reqtbody.appendChild(reqrow);
        var res=Calculate(C1,C2,C4,C5,sc1,0,sc4,0);
        
        reqrow=document.createElement('tr'); 
        reqrow.innerHTML=`
                <td>Net Adjustment</td>
                <td>${res.net_adjust_c1}</td>
                <td>${res.net_adjust_c2}</td>
                <td>0</td>
                <td>${res.net_adjust_c4}</td>
                <td>${res.net_adjust_c5}</td>
                <td>${res.net_adjust_total}</td>
        `;
        reqtbody.appendChild(reqrow);

        reqrow=document.createElement('tr'); 
        reqrow.innerHTML=`
                <td>To be Billed</td>
                <td>${res.to_be_billed_c1}</td>
                <td>${res.to_be_billed_c2}</td>
                <td>0</td>
                <td>${res.to_be_billed_c4}</td>
                <td>${res.to_be_billed_c5}</td>
                <td>${res.to_be_billed_total}</td>
        `;
        reqtbody.appendChild(reqrow);

        reqrow=document.createElement('tr'); 
        reqrow.innerHTML=`
                <td>Balance unit</td>
                <td>${res.Balance_adjust_unit_c1}</td>
                <td>${res.Balance_adjust_unit_c2}</td>
                <td>0</td>
                <td>${res.Balance_adjust_unit_c4}</td>
                <td>${res.Balance_adjust_unit_c5}</td>
                <td>${res.Balance_adjust_unit_total}</td>
        `;
        reqtbody.appendChild(reqrow);


        reqrow=document.createElement('tr');
        var windunits=(total*(1-perc));
           
        wc1=Math.round(windunits*0.16);
        wc2=Math.round(windunits*0.15);
        wc4=Math.round(windunits*0.42);
        wc5=Math.round(windunits*0.27);
        reqrow.innerHTML=`
                <td>Wind(${Math.round((1-perc)*100)}%)</td>
                <td>${wc1}</td>
                <td>${wc2}</td>
                <td>0</td>
                <td>${wc4}</td>
                <td>${wc5}</td>
                <td>${wc1+wc2+wc4+wc5}</td>
        `;
        reqtbody.appendChild(reqrow);    
        var rese=Calculate(res.to_be_billed_c1,res.to_be_billed_c2,res.to_be_billed_c4,res.to_be_billed_c5,wc1,wc2,wc4,wc5);
        
        reqrow=document.createElement('tr'); 
        reqrow.innerHTML=`
                <td>Net Adjustment</td>
                <td>${rese.net_adjust_c1}</td>
                <td>${rese.net_adjust_c2}</td>
                <td>0</td>
                <td>${rese.net_adjust_c4}</td>
                <td>${rese.net_adjust_c5}</td>
                <td>${rese.net_adjust_total}</td>
        `;
        reqtbody.appendChild(reqrow);

        reqrow=document.createElement('tr'); 
        reqrow.innerHTML=`
                <td>To be Billed</td>
                <td>${rese.to_be_billed_c1}</td>
                <td>${rese.to_be_billed_c2}</td>
                <td>0</td>
                <td>${rese.to_be_billed_c4}</td>
                <td>${rese.to_be_billed_c5}</td>
                <td>${rese.to_be_billed_total}</td>
        `;
        reqtbody.appendChild(reqrow);

        reqrow=document.createElement('tr'); 
        reqrow.innerHTML=`
                <td>Balance unit</td>
                <td>${rese.Balance_adjust_unit_c1}</td>
                <td>${rese.Balance_adjust_unit_c2}</td>
                <td>0</td>
                <td>${rese.Balance_adjust_unit_c4}</td>
                <td>${rese.Balance_adjust_unit_c5}</td>
                <td>${rese.Balance_adjust_unit_total}</td>
        `;
        reqtbody.appendChild(reqrow);


        C1*=9.85;
        C2*=9.85;
        C4*=7.88;
        C5*=7.49;
        costtotal=C1+C2+C4+C5;
        reqrow=document.createElement('tr');
        reqrow.innerHTML=`
                <td>Power purchase from EB</td>
                <td>${Math.round(C1)}</td>
                <td>${Math.round(C2)}</td>
                <td>0</td>
                <td>${Math.round(C4)}</td>
                <td>${Math.round(C5)}</td>
                <td>${(Math.round(costtotal))}</td>
        `;
        reqtbody.appendChild(reqrow);
        
          
        sc1*=6.35;
        sc4*=6.35;
        var sol_c1=res.net_adjust_c1*6.35;   
        var sol_c2=res.net_adjust_c2*6.35; 
        var sol_c4=res.net_adjust_c4*6.35; 
        var sol_c5= res.net_adjust_c5*6.35;    
        solsav= Math.round(sol_c1+sol_c2+sol_c4+sol_c5);  
       
        reqrow=document.createElement('tr');
        reqrow.innerHTML=`
                <td>Solar-Rate as per PP tarrif(Rs.6.35)</td>
                <td>${Math.round(sol_c1)}</td>
                <td>${Math.round(sol_c2)}</td>
                <td>0</td>
                <td>${Math.round(sol_c4)}</td>
                <td>${Math.round(sol_c5)}</td>
                <td>${solsav}</td>
        `;
         reqtbody.appendChild(reqrow);
        
       // document.getElementById("total").innerText = "The Total value: " +Math.round(costtotal*10)/10;

        wc1*=6.70;
        wc2*=6.70;
        wc4*=6.70;
        wc5*=6.70;
        windunits=Math.round(windunits);
        var win_c1=rese.net_adjust_c1*6.70;   
        var win_c2=rese.net_adjust_c2*6.70; 
        var win_c4=rese.net_adjust_c4*6.70;   
        var win_c5=rese.net_adjust_c5*6.70; 
        winsav=Math.round(win_c1+win_c2+win_c4+win_c5);
        reqrow=document.createElement('tr');
        reqrow.innerHTML=`
                <td>Wind-Rate as per PP tarrif(Rs.6.70)</td>
                <td>${Math.round(win_c1)}</td>
                <td>${Math.round(win_c2)}</td>
                <td>0</td>
                <td>${Math.round(win_c4)}</td>
                <td>${Math.round(win_c5)}</td>
                <td>${winsav}</td>
        `;
         reqtbody.appendChild(reqrow);

        var to_be_billed_tariff_c1=Math.round(rese.to_be_billed_c1*9.85);
        var to_be_billed_tariff_c2=Math.round(rese.to_be_billed_c2*9.85);         
        var to_be_billed_tariff_c4=Math.round(rese.to_be_billed_c4*7.88);         
        var to_be_billed_tariff_c5=Math.round(rese.to_be_billed_c5*7.49);
        var to_be_billed_tariff_total=to_be_billed_tariff_c1+to_be_billed_tariff_c2+to_be_billed_tariff_c4+to_be_billed_tariff_c5;
        reqrow=document.createElement('tr'); 
        reqrow.innerHTML=`
                <td>To be Billed tariff</td>
                <td>${to_be_billed_tariff_c1}</td>
                <td>${to_be_billed_tariff_c2}</td>
                <td>0</td>
                <td>${to_be_billed_tariff_c4}</td>
                <td>${to_be_billed_tariff_c5}</td>
                <td>${to_be_billed_tariff_total}</td>
        `;
        reqtbody.appendChild(reqrow);



        var totsav=costtotal-(solsav+winsav+to_be_billed_tariff_total);  
        reqrow=document.createElement('tr');
        reqrow.innerHTML=`
                <td>Total Saving</td>
                <td>${Math.round(C1-(sol_c1+win_c1+to_be_billed_tariff_c1))}</td>
                <td>${Math.round(C2-(sol_c2+win_c2+to_be_billed_tariff_c2))}</td>
                <td>0</td>
                <td>${Math.round(C4-(sol_c2+win_c4+to_be_billed_tariff_c4))}</td>
                <td>${Math.round(C5-(sol_c5+win_c5+to_be_billed_tariff_c5))}</td>
                <td>${Math.round(totsav)}</td>
        `;
         reqtbody.appendChild(reqrow);   
             reqrow=document.createElement('tr');
        reqrow.innerHTML=`
                <td>Total Net Saving per unit</td>
                
                <td>${Math.round((totsav/total)*100)/100}</td>
        `;
         reqtbody.appendChild(reqrow); 
          
          

            
        reqtable.appendChild(reqthead);
        reqtable.appendChild(reqtbody);
        topcontainer.appendChild(reqtable);
        prevtot=total;
        
    }