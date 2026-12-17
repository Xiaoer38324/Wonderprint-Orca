
var TargetPage=null;
var HasJumped=false;
var FallbackTimer=null;

function OnInit()
{
	TranslatePage();

	TargetPage=GetQueryString("target");

	RequestProfileStatus();

	// Fallback timeout in case the C++ -> JS signal fails (e.g., WebKit issues)
	FallbackTimer=setTimeout(JumpToTarget, 20*1000);
}

function RequestProfileStatus()
{
	var tSend={};
	tSend['sequence_id']=Math.round(new Date() / 1000);
	tSend['command']="request_userguide_profile_status";

	SendWXMessage( JSON.stringify(tSend) );
}

function HandleStudio( pVal )
{
	let strCmd=pVal['command'];
	
	if(strCmd=='userguide_profile_load_finish')
	{
		JumpToTarget();
	}
	else if(strCmd=='userguide_profile_loading')
	{
		// Bridge is alive and loading is still in progress; extend safety fallback.
		if(!HasJumped)
		{
			if(FallbackTimer!==null)
				clearTimeout(FallbackTimer);
			FallbackTimer=setTimeout(JumpToTarget, 120*1000);
		}
	}
}

function JumpToTarget()
{
	if(HasJumped || !TargetPage)
		return;
	HasJumped=true;
	if(FallbackTimer!==null)
	{
		clearTimeout(FallbackTimer);
		FallbackTimer=null;
	}
	window.open('../'+TargetPage+'/index.html','_self');
}