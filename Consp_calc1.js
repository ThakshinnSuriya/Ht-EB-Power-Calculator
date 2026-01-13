
function to_be_billed_1( a , b){
    if(a-b<=0){
        return 0;
    }
    else{
        return a-b;
    }
}
function inter_peak_adjust(a,b){
    if(a>0 && b>0){
        if(a<b){
            return a;
        }
        else{
            return b;
        }
    }
    return 0;
}
function Calculate(con_c1,con_c2,con_c4,con_c5,gen_c1,gen_c2,gen_c4,gen_c5){
    
    
   
    var con_total=con_c1+con_c2+con_c4+con_c5;
    var gen_total=gen_c1+gen_c2+gen_c4+gen_c5;
   
    var Is_interslot="Yes";
    //if want to give interslot value use this to develop
    var adjust_unit=0;
    
    rw=document.createElement("tr");    
    var inslot_c1=Math.round(gen_c1*(100-adjust_unit)/100);
    var inslot_c2=Math.round(gen_c2*(100-adjust_unit)/100);
    var inslot_c4=Math.round(gen_c4*(100-adjust_unit)/100);
    var inslot_c5=Math.round(gen_c5*(100-adjust_unit)/100);
    var inslot_total=inslot_c1+inslot_c2+inslot_c4+inslot_c5;
    
    

    var normal_adjustment_c1=Math.min(inslot_c1,con_c1);
    var normal_adjustment_c2=Math.min(inslot_c2,con_c2);
    var normal_adjustment_c4=Math.min(inslot_c4,con_c4);
    var normal_adjustment_c5=Math.min(inslot_c5,con_c5);

    var normal_adjustment_total=normal_adjustment_c1+normal_adjustment_c2+normal_adjustment_c4+normal_adjustment_c5;

   

    var to_be_billed_c1=to_be_billed_1(con_c1,inslot_c1);
    var to_be_billed_c2=to_be_billed_1(con_c2,inslot_c2);
    var to_be_billed_c4=to_be_billed_1(con_c4,inslot_c4);
    var to_be_billed_c5=to_be_billed_1(con_c5,inslot_c5);

    var to_be_billed_total=to_be_billed_c1+to_be_billed_c2+to_be_billed_c4+to_be_billed_c5;

  

    var Balance_adjust_unit_c1=inslot_c1-normal_adjustment_c1;
    var Balance_adjust_unit_c2=inslot_c2-normal_adjustment_c2;
    var Balance_adjust_unit_c4=inslot_c4-normal_adjustment_c4;
    var Balance_adjust_unit_c5=inslot_c5-normal_adjustment_c5;
    var Balance_adjust_unit_total=Balance_adjust_unit_c1+Balance_adjust_unit_c2+Balance_adjust_unit_c4+Balance_adjust_unit_c5;

 
    var inter_peak_adjust_c1=inter_peak_adjust(to_be_billed_c1,Balance_adjust_unit_c2);
    var inter_peak_adjust_c2=inter_peak_adjust(to_be_billed_c2,Balance_adjust_unit_c1);
    var inter_peak_adjust_c4=0;
    var inter_peak_adjust_c5=0
    var inter_peak_adjust_total=inter_peak_adjust_c1+inter_peak_adjust_c2+inter_peak_adjust_c4+inter_peak_adjust_c5;
    
 

    to_be_billed_c1-=inter_peak_adjust_c1;
    to_be_billed_c2-=inter_peak_adjust_c2;
    to_be_billed_c4-=inter_peak_adjust_c4;
    to_be_billed_c5-=inter_peak_adjust_c5;

    var to_be_billed_total=to_be_billed_c1+to_be_billed_c2+to_be_billed_c4+to_be_billed_c5;

   
    Balance_adjust_unit_c1-=inter_peak_adjust_c2;
    Balance_adjust_unit_c2-=inter_peak_adjust_c1;
   
    
    Balance_adjust_unit_total=Balance_adjust_unit_c1+Balance_adjust_unit_c2+Balance_adjust_unit_c4+Balance_adjust_unit_c5;
 

    var c2_interslot_c1=0;
    var c2_interslot_c2=0;
    var c2_interslot_c4=0;
    var c2_interslot_c5=0;
   
    if(Is_interslot=="Yes"){
        if(to_be_billed_c5>0&&Balance_adjust_unit_c2>0){
            c2_interslot_c5=Math.min(to_be_billed_c5,Balance_adjust_unit_c2);
        }
        if(to_be_billed_c4>0&&Balance_adjust_unit_c2>0){
            c2_interslot_c4=Math.min(to_be_billed_c4,Balance_adjust_unit_c2-c2_interslot_c5);
        }
       

    }
     var c2_interslot_total=c2_interslot_c4+c2_interslot_c5;
  

    to_be_billed_c1-=c2_interslot_c1;
    to_be_billed_c2-=c2_interslot_c2;
    to_be_billed_c4-=c2_interslot_c4;
    to_be_billed_c5-=c2_interslot_c5;

    var to_be_billed_total=to_be_billed_c1+to_be_billed_c2+to_be_billed_c4+to_be_billed_c5;

  
    
    Balance_adjust_unit_c2-=c2_interslot_c4+c2_interslot_c5;


    Balance_adjust_unit_total=Balance_adjust_unit_c1+Balance_adjust_unit_c2+Balance_adjust_unit_c4+Balance_adjust_unit_c5;
    

    var c1_interslot_c1=0;
    var c1_interslot_c2=0;
    var c1_interslot_c4=0;
    var c1_interslot_c5=0;
   
    if(Is_interslot=="Yes"){
        if(to_be_billed_c5>0&&Balance_adjust_unit_c1>0){
            c1_interslot_c5=Math.min(to_be_billed_c5,Balance_adjust_unit_c1);
        }
        if(to_be_billed_c4>0&&Balance_adjust_unit_c1>0){
            c1_interslot_c4=Math.min(to_be_billed_c4,Balance_adjust_unit_c1-c1_interslot_c5);
            
        }
       

    }

     var c1_interslot_total=c1_interslot_c4+c1_interslot_c5;
   
    
    to_be_billed_c1-=c1_interslot_c1;
    to_be_billed_c2-=c1_interslot_c2;
    to_be_billed_c4-=c1_interslot_c4;
    to_be_billed_c5-=c1_interslot_c5;

    var to_be_billed_total=to_be_billed_c1+to_be_billed_c2+to_be_billed_c4+to_be_billed_c5;

    

    
    Balance_adjust_unit_c1-=c1_interslot_c4+c1_interslot_c5;
   
    
    Balance_adjust_unit_total=Balance_adjust_unit_c1+Balance_adjust_unit_c2+Balance_adjust_unit_c4+Balance_adjust_unit_c5;
   
    
    var c4_interslot_c1=0;
    var c4_interslot_c2=0;
    var c4_interslot_c4=0;
    var c4_interslot_c5=0;
   
    if(Is_interslot=="Yes"){
        if(to_be_billed_c5>0&&Balance_adjust_unit_c4>0){
            c4_interslot_c5=Math.min(to_be_billed_c5,Balance_adjust_unit_c4);
        }
       

    }

     var c4_interslot_total=c4_interslot_c4+c4_interslot_c5;
    
    to_be_billed_c1-=c4_interslot_c1;
    to_be_billed_c2-=c4_interslot_c2;
    to_be_billed_c4-=c4_interslot_c4;
    to_be_billed_c5-=c4_interslot_c5;

    var to_be_billed_total=to_be_billed_c1+to_be_billed_c2+to_be_billed_c4+to_be_billed_c5;

  
     
    
    Balance_adjust_unit_c4-=c4_interslot_c5;
   
    Balance_adjust_unit_total=Balance_adjust_unit_c1+Balance_adjust_unit_c2+Balance_adjust_unit_c4+Balance_adjust_unit_c5;
   
    var net_adjust_c1=normal_adjustment_c1+inter_peak_adjust_c1+c2_interslot_c1+c1_interslot_c1+c4_interslot_c1;
    var net_adjust_c2=normal_adjustment_c2+inter_peak_adjust_c2+c2_interslot_c2+c1_interslot_c2+c4_interslot_c2;    
    var net_adjust_c4=normal_adjustment_c4+inter_peak_adjust_c4+c2_interslot_c4+c1_interslot_c4+c4_interslot_c4;
    var net_adjust_c5=normal_adjustment_c5+inter_peak_adjust_c5+c2_interslot_c5+c1_interslot_c5+c4_interslot_c5;    
    var net_adjust_total=net_adjust_c1+net_adjust_c2+net_adjust_c4+net_adjust_c5;
   
    return{
        net_adjust_c1,net_adjust_c2,net_adjust_c4,net_adjust_c5,net_adjust_total,
        to_be_billed_c1,to_be_billed_c2,to_be_billed_c4,to_be_billed_c5,to_be_billed_total,
        Balance_adjust_unit_c1,Balance_adjust_unit_c2,Balance_adjust_unit_c4,Balance_adjust_unit_c5,Balance_adjust_unit_total
    };
    

}