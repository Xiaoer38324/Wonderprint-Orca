var m_OldRegion='';
var m_Region='';
var m_HasProfileData=false;

function OnInit()
{
	//let strInput=JSON.stringify(cData);
	//HandleStudio(strInput);
	
	TranslatePage();
	
	RequestProfile();
}


function RequestProfile()
{
	var tSend={};
	tSend['sequence_id']=Math.round(new Date() / 1000);
	tSend['command']="request_userguide_profile";
	
	SendWXMessage( JSON.stringify(tSend) );
}

function HandleStudio( pVal )
{
	let strCmd=pVal['command'];
	//alert(strCmd);
	
	if(strCmd=='response_userguide_profile')
	{
		m_HasProfileData=true;
		HandleRegionlList(pVal['response']);
	}
	else if(strCmd=='userguide_profile_load_finish')
	{
		if(!m_HasProfileData)
			RequestProfile();
	}
}

function HandleRegionlList(  pItem )
{
	if(!pItem || !pItem.hasOwnProperty('region'))
		return;

	m_OldRegion=pItem['region'];
	
	let nNum=$(".RegionItem[region='"+m_OldRegion+"']").length;
	if( nNum==1 && m_Region=='' )
		ChooseRegion(m_OldRegion);
}


function ChooseRegion( strRegion )
{
	m_Region=strRegion;
	
	$('.RegionItem').removeClass('RegionSelected');
	$(".RegionItem[region='"+strRegion+"']").addClass('RegionSelected');
}

function GotoPolicyPage()
{
	let ItemSelected=$('.RegionSelected')[0];
	let RegionFinal=$(ItemSelected).attr("region");
	
	var tSend={};
	tSend['sequence_id']=Math.round(new Date() / 1000);
	tSend['command']="save_region";
	tSend['region']=RegionFinal;
	
	SendWXMessage( JSON.stringify(tSend) );
	
	window.location.href="../21/index.html";
}


